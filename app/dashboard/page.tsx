const stats = [
  { label: "Children Profiles", value: "12", note: "Profiles in workspace" },
  { label: "Observations", value: "248", note: "Records collected" },
  { label: "This Week", value: "36", note: "New observations" },
  { label: "Insights", value: "08", note: "Illustrative summaries" },
];

const activities = [
  {
    initials: "JD",
    name: "Child Profile A",
    action: "New observation recorded",
    time: "10 minutes ago",
    category: "Observation",
  },
  {
    initials: "MK",
    name: "Child Profile B",
    action: "Weekly review updated",
    time: "1 hour ago",
    category: "Progress",
  },
  {
    initials: "AL",
    name: "Child Profile C",
    action: "Observation notes added",
    time: "Yesterday",
    category: "Observation",
  },
];

const menuItems = [
  { label: "Overview", icon: "◫", href: "/dashboard", active: true },
  { label: "Children", icon: "♙", href: "/dashboard/children", active: false },
  {
    label: "Observations",
    icon: "▤",
    href: "/dashboard/observations",
    active: false,
  },
  {
    label: "Analytics",
    icon: "⌁",
    href: "/dashboard/analytics",
    active: false,
  },
  {
    label: "AI Insights",
    icon: "✧",
    href: "/dashboard/insights",
    active: false,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f6f8fb] text-[#15324f]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-7 md:flex">
          <a href="/" className="mb-12 flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2878d0] text-lg font-bold text-white">
              A
            </div>
            <span className="text-xl font-semibold tracking-tight">
              AutoSum
            </span>
          </a>

          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-blue-50 text-[#2878d0]"
                    : "text-slate-500 hover:bg-slate-50 hover:text-[#15324f]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-[#f5f9fd] p-4">
            <p className="text-sm font-semibold">Privacy matters</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Thoughtful data practices are central to the AutoSum experience.
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 sm:px-10">
            <div>
              <p className="text-sm text-slate-500">Workspace / Overview</p>
              <h1 className="mt-1 text-xl font-semibold">Dashboard</h1>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-[#2878d0]">
              EC
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#2878d0]">
                  WORKSPACE OVERVIEW
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Welcome back.
                </h2>
                <p className="mt-3 text-slate-500">
                  Here's an overview of your workspace activity.
                </p>
              </div>

              <a
                href="/dashboard/observations"
                className="rounded-full bg-[#2878d0] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1765b8]"
              >
                + New Observation
              </a>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-4 text-3xl font-semibold tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-3">
              <section className="rounded-2xl border border-slate-200 bg-white p-7 xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      Observation Activity
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Illustrative weekly overview
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
                    This week
                  </span>
                </div>

                <div className="mt-10 flex h-48 items-end justify-between gap-3 border-b border-slate-100 pb-2">
                  {[35, 58, 44, 78, 52, 90, 65].map((height, index) => (
                    <div
                      key={index}
                      className="flex flex-1 flex-col items-center justify-end gap-3"
                    >
                      <div
                        className="w-full max-w-12 rounded-t-lg bg-[#80b5ed] transition hover:bg-[#2878d0]"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-slate-400">
                        {
                          ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][
                            index
                          ]
                        }
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-5 text-slate-400">
                  Sample visualization only. No actual behavioral records are
                  displayed.
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="text-lg font-semibold">Quick Access</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Explore your workspace
                </p>

                <div className="mt-7 space-y-3">
                  {[
                    {
                      title: "Children Profiles",
                      description: "Manage profile information",
                      href: "/dashboard/children",
                    },
                    {
                      title: "Observations",
                      description: "Review recorded information",
                      href: "/dashboard/observations",
                    },
                    {
                      title: "Analytics",
                      description: "Explore data visualizations",
                      href: "/dashboard/analytics",
                    },
                  ].map(({ title, description, href }) => (
                    <a
                      href={href}
                      key={title}
                      className="block rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {description}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            </div>

            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Recent Activity</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Latest workspace updates
                  </p>
                </div>
                <button className="text-sm font-medium text-[#2878d0]">
                  View all
                </button>
              </div>

              <div className="mt-7 divide-y divide-slate-100">
                {activities.map((activity) => (
                  <div
                    key={activity.name}
                    className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-[#2878d0]">
                        {activity.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{activity.name}</p>
                        <p className="mt-1 text-sm text-slate-500">
                          {activity.action}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:justify-end">
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                        {activity.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              AutoSum Dashboard · Prototype interface · All displayed data is
              fictional.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
