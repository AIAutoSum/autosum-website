
type ChildProfile = {
  id: string;
  name: string;
  age: string;
  status: string;
  observations: number;
};

const sampleProfiles: Record<string, ChildProfile> = {
  "CH-001": {
    id: "CH-001",
    name: "Alex",
    age: "6–7 years",
    status: "Active",
    observations: 24,
  },
  "CH-002": {
    id: "CH-002",
    name: "Jordan",
    age: "8–9 years",
    status: "Active",
    observations: 18,
  },
  "CH-003": {
    id: "CH-003",
    name: "Taylor",
    age: "4–5 years",
    status: "Review",
    observations: 12,
  },
};

export default async function ChildDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const child = sampleProfiles[id];

  if (!child) {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Profile Not Found
          </h1>
          <p className="mt-2 text-slate-500">
            This child profile could not be found.
          </p>
          <a
            href="/dashboard/children"
            className="mt-6 inline-block text-blue-600 hover:underline"
          >
            ← Back to Children
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <a
          href="/dashboard/children"
          className="mb-6 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Children
        </a>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              CHILDREN / PROFILE DETAILS
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {child.name}
            </h1>
            <p className="mt-2 text-slate-500">
              Profile ID: {child.id}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              child.status === "Active"
                ? "bg-green-50 text-green-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {child.status}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Age Range</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {child.age}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Total Observations</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {child.observations}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Profile Status</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {child.status}
            </p>
          </section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Behavioral Observations
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Observation records associated with this profile will appear
              here.
            </p>
            <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center">
              <p className="text-sm text-slate-400">
                No observation details available yet.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Progress Overview
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Progress summaries and trends will be displayed here as
              observation data becomes available.
            </p>
            <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center">
              <p className="text-sm text-slate-400">
                No progress data available yet.
              </p>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Recent profile updates and observation activity will appear here.
          </p>
          <div className="mt-5 border-t border-slate-100 pt-5">
            <p className="text-sm text-slate-400">
              No recent activity to display.
            </p>
          </div>
        </section>

        <p className="mt-6 text-xs leading-5 text-slate-400">
          Fictional demonstration data only. This prototype does not provide
          clinical assessments or diagnoses.
        </p>
      </div>
    </main>
  );
}
