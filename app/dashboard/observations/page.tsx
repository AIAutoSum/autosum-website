"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { ChildProfile, BehavioralObservation } from "@/lib/types";
import {
  getChildren,
  saveChildren,
  getObservations,
  saveObservations,
} from "@/lib/storage";

export default function ObservationsPage() {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [observations, setObservations] = useState<BehavioralObservation[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [childId, setChildId] = useState("");
  const [date, setDate] = useState("2026-11-19");
  const [time, setTime] = useState("10:00");
  const [category, setCategory] =
    useState<BehavioralObservation["category"]>("Communication");
  const [behavior, setBehavior] = useState("");
  const [antecedent, setAntecedent] = useState("");
  const [consequence, setConsequence] = useState("");
  const [notes, setNotes] = useState("");

  const [successMessage, setSuccessMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const savedChildren = getChildren();
    const savedObservations = getObservations();

    setChildren(savedChildren);
    setChildId(savedChildren[0]?.id ?? "");

    if (savedObservations.length > 0) {
      setObservations(savedObservations);
    } else {
      const alex = savedChildren.find((child) => child.name === "Alex");
      const jordan = savedChildren.find((child) => child.name === "Jordan");

      const sampleObservations: BehavioralObservation[] = [];

      if (alex) {
        sampleObservations.push({
          id: "OBS-DEMO-001",
          childId: alex.id,
          date: "2026-11-18",
          time: "10:30",
          category: "Communication",
          behavior: "Used a verbal request to ask for a toy",
          antecedent: "Preferred toy was visible",
          consequence: "Caregiver acknowledged the request",
          notes: "Fictional demonstration record.",
          createdAt: new Date().toISOString(),
        });
      }

      if (jordan) {
        sampleObservations.push({
          id: "OBS-DEMO-002",
          childId: jordan.id,
          date: "2026-11-18",
          time: "14:15",
          category: "Social Interaction",
          behavior: "Participated in a turn-taking activity",
          antecedent: "Adult introduced a shared game",
          consequence: "Activity continued with support",
          notes: "Fictional demonstration record.",
          createdAt: new Date().toISOString(),
        });
      }

      setObservations(sampleObservations);
      saveObservations(sampleObservations);
    }

    setIsLoaded(true);
  }, []);

  function resetForm() {
    setDate("2026-11-19");
    setTime("10:00");
    setCategory("Communication");
    setBehavior("");
    setAntecedent("");
    setConsequence("");
    setNotes("");
    setEditingId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!childId || !behavior.trim()) return;

    let updatedObservations: BehavioralObservation[];
    let message: string;

    if (editingId) {
      updatedObservations = observations.map((item) =>
        item.id === editingId
          ? {
              ...item,
              childId,
              date,
              time,
              category,
              behavior: behavior.trim(),
              antecedent: antecedent.trim(),
              consequence: consequence.trim(),
              notes: notes.trim(),
            }
          : item,
      );

      message = "Observation updated successfully!";
    } else {
      const newObservation: BehavioralObservation = {
        id: crypto.randomUUID(),
        childId,
        date,
        time,
        category,
        behavior: behavior.trim(),
        antecedent: antecedent.trim(),
        consequence: consequence.trim(),
        notes: notes.trim(),
        createdAt: new Date().toISOString(),
      };

      updatedObservations = [newObservation, ...observations];
      message = "Observation recorded successfully!";
    }

    setObservations(updatedObservations);
    saveObservations(updatedObservations);

    // Recalculate observation counts for all child profiles.
    const updatedChildren = children.map((child) => ({
      ...child,
      observationCount: updatedObservations.filter(
        (item) => item.childId === child.id,
      ).length,
    }));

    setChildren(updatedChildren);
    saveChildren(updatedChildren);

    resetForm();
    setSuccessMessage(message);

    window.setTimeout(() => setSuccessMessage(""), 3000);
  }

  function handleEdit(item: BehavioralObservation) {
    setEditingId(item.id);
    setChildId(item.childId);
    setDate(item.date);
    setTime(item.time);
    setCategory(item.category);
    setBehavior(item.behavior);
    setAntecedent(item.antecedent);
    setConsequence(item.consequence);
    setNotes(item.notes);

    setSuccessMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this observation? This action cannot be undone.",
    );

    if (!confirmed) return;

    const updatedObservations = observations.filter((item) => item.id !== id);

    setObservations(updatedObservations);
    saveObservations(updatedObservations);

    const updatedChildren = children.map((child) => ({
      ...child,
      observationCount: updatedObservations.filter(
        (item) => item.childId === child.id,
      ).length,
    }));

    setChildren(updatedChildren);
    saveChildren(updatedChildren);

    if (editingId === id) {
      resetForm();
    }

    setSuccessMessage("Observation deleted successfully!");

    window.setTimeout(() => setSuccessMessage(""), 3000);
  }

  function getChildName(id: string) {
    return children.find((child) => child.id === id)?.name ?? "Unknown Child";
  }

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="mx-auto max-w-7xl text-slate-500">
          Loading observations...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            WORKSPACE / OBSERVATIONS
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Behavioral Observations
          </h1>
          <p className="mt-2 text-slate-500">
            Record and review behavioral observations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-slate-900">
                {editingId ? "Edit Observation" : "New Observation"}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Enter factual, objective observations.
              </p>

              {successMessage && (
                <div
                  role="status"
                  className="mt-5 rounded-xl bg-green-50 p-3 text-sm text-green-700"
                >
                  {successMessage}
                </div>
              )}

              {children.length === 0 && (
                <div className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
                  No child profiles found. Please add a child profile first.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Child Profile
                  </label>
                  <select
                    required
                    value={childId}
                    onChange={(event) => setChildId(event.target.value)}
                    disabled={children.length === 0}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                  >
                    {children.map((child) => (
                      <option key={child.id} value={child.id}>
                        {child.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Time
                    </label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(event) => setTime(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-3"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Observation Category
                  </label>
                  <select
                    value={category}
                    onChange={(event) =>
                      setCategory(
                        event.target.value as BehavioralObservation["category"],
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                  >
                    <option>Communication</option>
                    <option>Social Interaction</option>
                    <option>Daily Living Skills</option>
                    <option>Learning and Engagement</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Observed Behavior *
                  </label>
                  <textarea
                    required
                    value={behavior}
                    onChange={(event) => setBehavior(event.target.value)}
                    placeholder="Describe what you directly observed..."
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Antecedent (What happened before?)
                  </label>
                  <textarea
                    value={antecedent}
                    onChange={(event) => setAntecedent(event.target.value)}
                    placeholder="Describe the situation before the behavior..."
                    rows={2}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Consequence (What happened after?)
                  </label>
                  <textarea
                    value={consequence}
                    onChange={(event) => setConsequence(event.target.value)}
                    placeholder="Describe what happened immediately afterward..."
                    rows={2}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Additional Notes
                  </label>
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Optional additional context..."
                    rows={2}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </div>

                <button
                  type="submit"
                  disabled={children.length === 0}
                  className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingId ? "Save Changes" : "Save Observation"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel Editing
                  </button>
                )}
              </form>
            </div>
          </section>

          <section className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Observation History
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {observations.length} records
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Recent
                </span>
              </div>

              <div className="space-y-4">
                {observations.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center">
                    <p className="font-medium text-slate-700">
                      No observations yet
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Your saved observations will appear here.
                    </p>
                  </div>
                ) : (
                  observations.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl border border-slate-100 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">
                          {getChildName(item.childId)}
                        </span>

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {item.category}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {item.behavior || "No behavior description provided."}
                      </p>

                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {item.antecedent && (
                          <div className="rounded-lg bg-slate-50 p-3">
                            <p className="text-xs font-semibold text-slate-500">
                              BEFORE
                            </p>
                            <p className="mt-1 text-sm text-slate-700">
                              {item.antecedent}
                            </p>
                          </div>
                        )}

                        {item.consequence && (
                          <div className="rounded-lg bg-slate-50 p-3">
                            <p className="text-xs font-semibold text-slate-500">
                              AFTER
                            </p>
                            <p className="mt-1 text-sm text-slate-700">
                              {item.consequence}
                            </p>
                          </div>
                        )}
                      </div>

                      {item.notes && (
                        <p className="mt-3 text-sm text-slate-500">
                          Notes: {item.notes}
                        </p>
                      )}

                      <p className="mt-4 text-xs text-slate-400">
                        {item.date} · {item.time}
                      </p>

                      <div className="mt-4 flex gap-3 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-400">
          Fictional demonstration data only. Records are stored in this
          browser's local storage. Do not enter real children's personal or
          health information.
        </p>
      </div>
    </main>
  );
}
