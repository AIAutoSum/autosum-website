"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChildProfile, BehavioralObservation } from "@/lib/types";
import { getChildren, getObservations } from "@/lib/storage";

type AIAnalysis = {
  summary: string;
  patterns: {
    pattern: string;
    evidence: string[];
    confidence: "low" | "medium" | "high";
  }[];
  changes: string[];
  questions: string[];
};

function getConfidenceStyle(confidence: string) {
  switch (confidence) {
    case "high":
      return "bg-green-100 text-green-700";
    case "medium":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function getEvidenceDate(evidence: string) {
  const match = evidence.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function getEvidenceActivity(evidence: string) {
  const match = evidence.match(/Recorded behavior:\s*([^|]+)/);
  if (!match) return evidence;

  const behavior = match[1].trim();

  if (behavior.toLowerCase().includes("puzzle")) {
    return "Puzzle completion";
  }

  if (behavior.toLowerCase().includes("shoe")) {
    return "Putting on shoes";
  }

  if (behavior.toLowerCase().includes("box")) {
    return "Opening a box";
  }

  return behavior;
}

export default function InsightsPage() {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [observations, setObservations] = useState<BehavioralObservation[]>([]);
  const [selectedChildId, setSelectedChildId] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [expandedPatterns, setExpandedPatterns] = useState<number[]>([]);

  useEffect(() => {
    setChildren(getChildren());
    setObservations(getObservations());
    setIsLoaded(true);
  }, []);

  const filteredObservations = useMemo(() => {
    if (selectedChildId === "all") {
      return observations;
    }

    return observations.filter(
      (observation) => observation.childId === selectedChildId,
    );
  }, [observations, selectedChildId]);

  const categoryInsights = useMemo(() => {
    const categories = [
      "Communication",
      "Social Interaction",
      "Daily Living Skills",
      "Learning and Engagement",
      "Other",
    ];

    return categories.map((category) => ({
      name: category,
      count: filteredObservations.filter(
        (observation) => observation.category === category,
      ).length,
    }));
  }, [filteredObservations]);

  const totalObservations = filteredObservations.length;

  const mostRecordedCategory = [...categoryInsights].sort(
    (a, b) => b.count - a.count,
  )[0];

  const uniqueDates = new Set(
    filteredObservations.map((item) => item.date).filter(Boolean),
  ).size;

  async function generateInsights() {
    if (filteredObservations.length === 0) {
      setError("There are no observations available to analyze.");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setAnalysis(null);
    setExpandedPatterns([]);

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          observations: filteredObservations,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to generate insights.");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      console.error("AI insights error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while generating insights.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  function togglePattern(index: number) {
    setExpandedPatterns((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  if (!isLoaded) {
    return <div className="p-10">Loading insights...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            WORKSPACE / AI INSIGHTS
          </p>

          <h1 className="text-3xl font-bold text-slate-900">AI Insights</h1>

          <p className="mt-2 text-slate-500">
            Explore patterns in recorded behavioral observations.
          </p>
        </div>

        {/* Child Selector */}
        <div className="mb-8">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Select Child
          </label>

          <select
            value={selectedChildId}
            onChange={(event) => {
              setSelectedChildId(event.target.value);
              setAnalysis(null);
              setError("");
              setExpandedPatterns([]);
            }}
            className="w-full max-w-xs rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <option value="all">All Children</option>

            {children.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name}
              </option>
            ))}
          </select>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Total Observations</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {totalObservations}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Observation Dates</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {uniqueDates}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Most Recorded Category</p>
            <p className="mt-3 text-xl font-bold text-slate-900">
              {totalObservations > 0
                ? mostRecordedCategory.name
                : "No data yet"}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              {totalObservations > 0
                ? `${mostRecordedCategory.count} observations`
                : "Add observations to begin."}
            </p>
          </div>
        </div>

        {/* Category Breakdown */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Observation Breakdown
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Distribution of recorded observations by category.
          </p>

          <div className="mt-6 space-y-5">
            {categoryInsights.map((category) => {
              const percentage =
                totalObservations > 0
                  ? Math.round((category.count / totalObservations) * 100)
                  : 0;

              return (
                <div key={category.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {category.name}
                    </span>

                    <span className="text-slate-500">
                      {category.count} ({percentage}%)
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* AI Analysis */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-blue-600">
                POWERED BY LOCAL AI
              </p>

              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                Behavioral Analysis
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                AI-generated insights based on recorded observations.
              </p>
            </div>

            <button
              onClick={generateInsights}
              disabled={isAnalyzing || totalObservations === 0}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAnalyzing ? "Analyzing..." : "Generate AI Insights"}
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {isAnalyzing && (
            <div className="mt-8 rounded-xl bg-slate-50 p-8 text-center">
              <p className="font-medium text-slate-700">
                Analyzing observations...
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Your local AI model is processing the records.
              </p>
            </div>
          )}

          {analysis && !isAnalyzing && (
            <div className="mt-8 space-y-8">
              {/* Summary */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900">
                  Analysis Summary
                </h3>

                <div className="mt-3 rounded-xl bg-blue-50 p-5">
                  <p className="leading-7 text-slate-700">{analysis.summary}</p>
                </div>
              </section>

              {/* Patterns */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Observed Patterns
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Potential recurring behaviors supported by recorded
                      evidence.
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    {analysis.patterns.length} detected
                  </span>
                </div>

                {analysis.patterns.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-8 text-center">
                    <p className="font-medium text-slate-700">
                      No recurring patterns identified
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      More consistent observations across multiple dates may
                      help identify recurring behaviors.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-4">
                    {analysis.patterns.map((item, index) => {
                      const dates = new Set(
                        item.evidence
                          .map(getEvidenceDate)
                          .filter((date): date is string => Boolean(date)),
                      );

                      const isExpanded = expandedPatterns.includes(index);

                      return (
                        <article
                          key={index}
                          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                          <div className="p-5 md:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                                Pattern {index + 1}
                              </span>

                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getConfidenceStyle(item.confidence)}`}
                              >
                                {item.confidence} confidence
                              </span>
                            </div>

                            <h4 className="mt-3 text-lg font-semibold leading-7 text-slate-900">
                              {item.pattern}
                            </h4>

                            {/* Evidence Statistics */}
                            <div className="mt-5 grid grid-cols-2 gap-3">
                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-2xl font-bold text-slate-900">
                                  {item.evidence.length}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  Supporting observations
                                </p>
                              </div>

                              <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-2xl font-bold text-slate-900">
                                  {dates.size}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  Recorded dates
                                </p>
                              </div>
                            </div>

                            {/* Evidence Toggle */}
                            <button
                              type="button"
                              onClick={() => togglePattern(index)}
                              aria-expanded={isExpanded}
                              className="mt-5 flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              <span>
                                {isExpanded
                                  ? "Hide Supporting Evidence"
                                  : "View Supporting Evidence"}
                              </span>

                              <span className="text-lg">
                                {isExpanded ? "−" : "+"}
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="mt-4 space-y-3">
                                {item.evidence.map(
                                  (evidence, evidenceIndex) => (
                                    <div
                                      key={evidenceIndex}
                                      className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-blue-600">
                                          Evidence {evidenceIndex + 1}
                                        </span>

                                        <span className="text-xs text-slate-500">
                                          {getEvidenceDate(evidence) ??
                                            "Date unavailable"}
                                        </span>
                                      </div>

                                      <p className="mt-2 text-sm font-medium text-slate-800">
                                        {getEvidenceActivity(evidence)}
                                      </p>

                                      <p className="mt-2 text-sm leading-6 text-slate-600">
                                        {evidence}
                                      </p>
                                    </div>
                                  ),
                                )}
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Changes */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900">
                  Changes Across Dates
                </h3>

                {analysis.changes.length === 0 ? (
                  <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    No date-based changes were identified.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {analysis.changes.map((change, index) => (
                      <li
                        key={index}
                        className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700"
                      >
                        {change}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Questions */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900">
                  Questions for Further Observation
                </h3>

                {analysis.questions.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500">
                    No additional questions were generated.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {analysis.questions.map((question, index) => (
                      <li
                        key={index}
                        className="rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-700"
                      >
                        {question}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}

          {!analysis && !isAnalyzing && !error && (
            <div className="mt-8 rounded-xl bg-slate-50 p-8 text-center">
              <p className="font-medium text-slate-700">
                Ready to analyze your observations?
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Select a child and click Generate AI Insights.
              </p>
            </div>
          )}
        </section>

        {/* Disclaimer */}
        <p className="mt-6 text-xs leading-5 text-slate-400">
          AI-generated insights are informational summaries of recorded
          observations. They do not establish developmental progress, diagnoses,
          treatment effectiveness, or clinical recommendations. Always review
          AI-generated content for accuracy.
        </p>
      </div>
    </main>
  );
}
