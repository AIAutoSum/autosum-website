import {
  detectBehaviorPatterns,
  type SafeObservation,
  type VerifiedPattern,
} from "@/lib/behavior-analysis";

import { NextResponse } from "next/server";

type ModelAnalysis = {
  summary: string;
  patterns: unknown[];
  changes: string[];
  questions: string[];
};

type AutoSumAnalysis = {
  summary: string;
  patterns: VerifiedPattern[];
  changes: string[];
  questions: string[];
};

function sanitizeText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidAnalysis(value: unknown): value is ModelAnalysis {
  if (!value || typeof value !== "object") {
    return false;
  }

  const analysis = value as Record<string, unknown>;

  return (
    typeof analysis.summary === "string" &&
    Array.isArray(analysis.patterns) &&
    Array.isArray(analysis.changes) &&
    analysis.changes.every((item) => typeof item === "string") &&
    Array.isArray(analysis.questions) &&
    analysis.questions.every((item) => typeof item === "string")
  );
}

function getFallbackSummary(observations: SafeObservation[]): string {
  const uniqueDates = new Set(observations.map((item) => item.date));

  const uniqueBehaviors = Array.from(
    new Set(observations.map((item) => item.behavior)),
  );

  if (uniqueBehaviors.length === 1) {
    return (
      `${observations.length} observations across ` +
      `${uniqueDates.size} dates recorded the following ` +
      `behavior: ${uniqueBehaviors[0]}`
    );
  }

  return (
    `${observations.length} observations were recorded ` +
    `across ${uniqueDates.size} dates. Recorded behaviors: ` +
    uniqueBehaviors.slice(0, 5).join("; ")
  );
}

function isSummaryGrounded(
  summary: string,
  observations: SafeObservation[],
): boolean {
  const sourceText = observations
    .map((item) =>
      [
        item.date,
        item.category,
        item.behavior,
        item.antecedent,
        item.consequence,
        item.notes,
      ].join(" "),
    )
    .join(" ")
    .toLowerCase();

  const sourceWords = new Set(sourceText.match(/[a-z0-9]+/g) ?? []);

  const summaryWords = summary.toLowerCase().match(/[a-z0-9]+/g) ?? [];

  const ignoredWords = new Set([
    "a",
    "an",
    "and",
    "are",
    "as",
    "at",
    "by",
    "for",
    "from",
    "in",
    "into",
    "is",
    "it",
    "of",
    "on",
    "or",
    "the",
    "to",
    "was",
    "were",
    "with",
    "across",
    "recorded",
    "observations",
    "observation",
    "dates",
    "date",
    "include",
    "includes",
    "including",
  ]);

  return (
    summaryWords.length > 0 &&
    summaryWords
      .filter((word) => !ignoredWords.has(word))
      .every((word) => sourceWords.has(word))
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      !body ||
      !Array.isArray(body.observations) ||
      body.observations.length === 0 ||
      body.observations.length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide between 1 and 100 observations.",
        },
        { status: 400 },
      );
    }

    const safeObservations: SafeObservation[] = body.observations.map(
      (item: Record<string, unknown>) => ({
        id: sanitizeText(item.id, 100),
        date: sanitizeText(item.date, 30),
        category: sanitizeText(item.category, 100),
        behavior: sanitizeText(item.behavior, 1000),
        antecedent: sanitizeText(item.antecedent, 1000),
        consequence: sanitizeText(item.consequence, 1000),
        notes: sanitizeText(item.notes, 1000),
      }),
    );

    const invalidObservations = safeObservations.filter((item) => {
      const behavior = item.behavior.toLowerCase();

      return (
        !item.id ||
        !item.date ||
        !item.category ||
        !item.behavior ||
        ["test", "testing", "unknown", "n/a", "na", "none"].includes(
          behavior,
        ) ||
        /^\d+$/.test(behavior)
      );
    });

    if (invalidObservations.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Some observations need more detail before AI analysis.",
          incompleteObservations: invalidObservations.map((item) => item.id),
        },
        { status: 422 },
      );
    }

    const ids = safeObservations.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
      return NextResponse.json(
        {
          success: false,
          error: "Observation IDs must be unique.",
        },
        { status: 400 },
      );
    }

    const systemPrompt = `
You are AutoSum, an objective behavioral observation
analytics assistant.

Analyze only the observations supplied in this request.

RULES:
1. Use only recorded facts.
2. Do not invent activities, behaviors, events, or outcomes.
3. Do not infer diagnoses, developmental progress,
   improvement, regression, causes, or treatment effectiveness.
4. Do not combine unrelated observations.
5. Keep the summary concise and objective.
6. Do not invent changes across dates.
7. Ask useful follow-up questions when important
   information is missing.
8. Do not generate patterns. The application handles
   repeated behavior detection separately.

Return valid JSON only:

{
  "summary": "Concise factual summary",
  "patterns": [],
  "changes": [],
  "questions": []
}
`;

    const ollamaResponse = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-oss:20b",
        stream: false,
        format: "json",
        options: {
          temperature: 0.2,
        },
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: JSON.stringify({
              observations: safeObservations,
            }),
          },
        ],
      }),
      signal: AbortSignal.timeout(120000),
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Local AI returned status ${ollamaResponse.status}.`);
    }

    const ollamaData = await ollamaResponse.json();
    const content = ollamaData.message?.content;

    if (typeof content !== "string" || !content.trim()) {
      throw new Error("Local AI returned an empty response.");
    }

    let parsedAnalysis: unknown;

    try {
      parsedAnalysis = JSON.parse(content);
    } catch {
      throw new Error("Local AI returned invalid JSON.");
    }

    if (!isValidAnalysis(parsedAnalysis)) {
      throw new Error("Local AI returned an invalid response structure.");
    }

    const modelAnalysis = parsedAnalysis as ModelAnalysis;

    const summary = isSummaryGrounded(modelAnalysis.summary, safeObservations)
      ? modelAnalysis.summary
      : getFallbackSummary(safeObservations);

    // Deterministic pattern detection from original observations.
    const patterns = detectBehaviorPatterns(safeObservations);

    const analysis: AutoSumAnalysis = {
      summary,
      patterns,
      changes: modelAnalysis.changes,
      questions: modelAnalysis.questions,
    };

    return NextResponse.json({
      success: true,
      insights: JSON.stringify(analysis, null, 2),
      analysis,
    });
  } catch (error) {
    console.error("AutoSum analysis error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to generate insights. Please check that Ollama is running and try again.",
      },
      { status: 500 },
    );
  }
}
