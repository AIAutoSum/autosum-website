"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChildProfile, BehavioralObservation } from "@/lib/types";
import { getChildren, getObservations } from "@/lib/storage";

const categoryConfig = [
  { name: "Communication", color: "bg-blue-500" },
  { name: "Social Interaction", color: "bg-purple-500" },
  { name: "Daily Living Skills", color: "bg-emerald-500" },
  { name: "Learning and Engagement", color: "bg-amber-500" },
  { name: "Other", color: "bg-rose-500" },
] as const;

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("7");
  const [selectedChild, setSelectedChild] = useState("all");

  const [observations, setObservations] = useState<BehavioralObservation[]>([]);

  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved data from browser storage.
  useEffect(() => {
    setObservations(getObservations());
    setChildren(getChildren());
    setIsLoaded(true);
  }, []);

  // Generate the selected date range.
  const dateRange = useMemo(() => {
    const days = Number(period);
    const dates: { key: string; label: string }[] = [];

    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      dates.push({
        key: getLocalDateKey(date),
        label: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
      });
    }

    return dates;
  }, [period]);

  // Filter observations by date and selected child.
  const filteredObservations = useMemo(() => {
    const validDates = new Set(dateRange.map((date) => date.key));

    return observations.filter((observation) => {
      const matchesDate = validDates.has(observation.date);

      const matchesChild =
        selectedChild === "all" || observation.childId === selectedChild;

      return matchesDate && matchesChild;
    });
  }, [observations, dateRange, selectedChild]);

  // Calculate category totals.
  const categories = useMemo(() => {
    return categoryConfig.map((category) => ({
      ...category,
      value: filteredObservations.filter(
        (observation) => observation.category === category.name,
      ).length,
    }));
  }, [filteredObservations]);

  const totalObservations = filteredObservations.length;

  const activeDays = new Set(
    filteredObservations.map((observation) => observation.date),
  ).size;

  // Calculate daily observation counts by category.
  const dailyData = useMemo(() => {
    return dateRange.map((date) => {
      const dailyObservations = filteredObservations.filter(
        (observation) => observation.date === date.key,
      );

      return {
        ...date,
        counts: categoryConfig.map((category) => ({
          name: category.name,
          color: category.color,
          value: dailyObservations.filter(
            (observation) => observation.category === category.name,
          ).length,
        })),
        total: dailyObservations.length,
      };
    });
  }, [dateRange, filteredObservations]);

  const maxValue = Math.max(1, ...dailyData.map((item) => item.total));

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="mx-auto max-w-7xl text-slate-500">
          Loading analytics...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              WORKSPACE / ANALYTICS
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Analytics Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              Explore observation patterns and activity summaries.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedChild}
              onChange={(event) => setSelectedChild(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
            >
              <option value="all">All Children</option>

              {children.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.name}
                </option>
              ))}
            </select>

            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
            >
              <option value="3">Last 3 Days</option>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
            </select>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Observations</p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {totalObservations}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              In the selected period
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Categories Tracked</p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {categoryConfig.length}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Available observation categories
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Active Days</p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {activeDays}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Days with recorded observations
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Children Tracked</p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {children.length}
            </p>

            <p className="mt-2 text-xs text-slate-400">Saved child profiles</p>
          </div>
        </div>

        {/* Trend Chart */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-slate-900">
              Observation Trends
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Daily observation counts by category
            </p>
          </div>

          {/* Chart Legend */}
          <div className="flex flex-wrap gap-5 text-xs text-slate-600">
            {categoryConfig.map((category) => (
              <span key={category.name} className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${category.color}`} />
                {category.name}
              </span>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-slate-200 px-2">
            {dailyData.map((item) => (
              <div
                key={item.key}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-full w-full max-w-14 items-end gap-0.5">
                  {item.counts.map((category) => (
                    <div
                      key={category.name}
                      title={`${category.name}: ${category.value}`}
                      className={`flex-1 rounded-t-sm ${category.color}`}
                      style={{
                        height: `${(category.value / maxValue) * 85}%`,
                        minHeight: category.value > 0 ? "3px" : "0px",
                      }}
                    />
                  ))}
                </div>

                <span className="pb-2 text-xs text-slate-500">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {totalObservations === 0 && (
            <p className="mt-5 text-center text-sm text-slate-400">
              No observations recorded during this period.
            </p>
          )}
        </section>

        {/* Category Distribution */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Category Distribution
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Actual observation records across different categories
          </p>

          <div className="mt-8 space-y-6">
            {categories.map((category) => {
              const percentage =
                totalObservations > 0
                  ? Math.round((category.value / totalObservations) * 100)
                  : 0;

              return (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-slate-700">
                      {category.name}
                    </span>

                    <span className="text-sm text-slate-500">
                      {category.value} ({percentage}%)
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${category.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Disclaimer */}
        <p className="mt-6 text-xs leading-5 text-slate-400">
          Analytics are calculated from demonstration records stored in this
          browser. Observation frequency does not establish behavioral progress,
          clinical outcomes, or treatment effectiveness.
        </p>
      </div>
    </main>
  );
}
