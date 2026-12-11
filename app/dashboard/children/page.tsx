"use client";

import { useEffect, useState } from "react";
import type { ChildProfile } from "@/lib/types";
import { getChildren, saveChildren } from "@/lib/storage";

type Child = ChildProfile & {
  initials: string;
  color: string;
  lastUpdated: string;
};

const initialChildren: Child[] = [
  {
    id: "CH-001",
    name: "Alex",
    ageRange: "6–7 years",
    status: "Active",
    observationCount: 24,
    createdAt: "2026-11-19T09:00:00.000Z",
    initials: "A",
    color: "bg-blue-100 text-blue-700",
    lastUpdated: "Today",
  },
  {
    id: "CH-002",
    name: "Jordan",
    ageRange: "8–9 years",
    status: "Active",
    observationCount: 18,
    createdAt: "2026-11-18T09:00:00.000Z",
    initials: "J",
    color: "bg-purple-100 text-purple-700",
    lastUpdated: "Yesterday",
  },
  {
    id: "CH-003",
    name: "Taylor",
    ageRange: "4–5 years",
    status: "Review",
    observationCount: 12,
    createdAt: "2026-11-16T09:00:00.000Z",
    initials: "T",
    color: "bg-emerald-100 text-emerald-700",
    lastUpdated: "Nov 16, 2026",
  },
];

function addDisplayFields(child: ChildProfile): Child {
  return {
    ...child,
    initials: child.name.charAt(0).toUpperCase(),
    color: "bg-blue-100 text-blue-700",
    lastUpdated: "Saved profile",
  };
}

export default function ChildrenPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("4–5 years");

  useEffect(() => {
    const savedChildren = getChildren();

    if (savedChildren.length > 0) {
      setChildren(savedChildren.map(addDisplayFields));
    } else {
      setChildren(initialChildren);
      saveChildren(initialChildren);
    }

    setIsLoaded(true);
  }, []);

  function handleAddChild(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = childName.trim();
    if (!trimmedName) return;

    const newChild: Child = {
      id: `CH-${crypto.randomUUID()}`,
      name: trimmedName,
      ageRange: childAge,
      status: "Active",
      observationCount: 0,
      createdAt: new Date().toISOString(),
      initials: trimmedName.charAt(0).toUpperCase(),
      color: "bg-blue-100 text-blue-700",
      lastUpdated: "Just added",
    };

    const updatedChildren = [...children, newChild];

    setChildren(updatedChildren);
    saveChildren(updatedChildren);

    setChildName("");
    setChildAge("4–5 years");
    setIsModalOpen(false);
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading child profiles...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              WORKSPACE / CHILDREN
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Children Profiles
            </h1>
            <p className="mt-2 text-slate-500">
              Manage profiles and review behavioral observation activity.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add Child
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Profiles</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {children.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Active Profiles</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {children.filter((child) => child.status === "Active").length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Observations</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {children.reduce(
                (total, child) => total + child.observationCount,
                0,
              )}
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              All Children
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Sample profiles for the AutoSum prototype.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {children.map((child) => (
              <div
                key={child.id}
                className="flex flex-col gap-4 p-6 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full font-semibold ${child.color}`}
                  >
                    {child.initials}
                  </div>

                  <div>
                    <a
                      href={`/dashboard/children/${child.id}`}
                      className="font-semibold text-slate-900 transition hover:text-blue-600"
                    >
                      {child.name}
                    </a>

                    <p className="mt-1 text-sm text-slate-500">
                      {child.id} · {child.ageRange}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div>
                    <p className="text-slate-400">Observations</p>
                    <p className="mt-1 font-semibold text-slate-700">
                      {child.observationCount}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-400">Last Updated</p>
                    <p className="mt-1 font-medium text-slate-700">
                      {child.lastUpdated}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      child.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : child.status === "Review"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {child.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-6 text-xs leading-5 text-slate-400">
          All profiles are fictional demonstration data. Profiles are currently
          stored in this browser only. Do not enter real children's personal or
          health information.
        </p>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Add Child Profile
              </h2>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-2xl text-slate-400 hover:text-slate-700"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddChild} className="space-y-5">
              <div>
                <label
                  htmlFor="childName"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Child's Nickname
                </label>

                <input
                  id="childName"
                  type="text"
                  required
                  maxLength={30}
                  value={childName}
                  onChange={(event) => setChildName(event.target.value)}
                  placeholder="Enter a nickname"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="childAge"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Age Range
                </label>

                <select
                  id="childAge"
                  value={childAge}
                  onChange={(event) => setChildAge(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option>2–3 years</option>
                  <option>4–5 years</option>
                  <option>6–7 years</option>
                  <option>8–9 years</option>
                  <option>10–12 years</option>
                  <option>13+ years</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
