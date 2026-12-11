
const capabilities = [
  {
    number: "01",
    title: "Behavior Observation",
    description:
      "Capture everyday behavioral observations in a structured and consistent way, creating a clearer picture of each child's daily experiences.",
    tag: "OBSERVE",
  },
  {
    number: "02",
    title: "AI-Powered Insights",
    description:
      "Explore behavioral patterns and changes over time with AI-assisted data analysis designed to make complex information easier to understand.",
    tag: "UNDERSTAND",
  },
  {
    number: "03",
    title: "Progress Tracking",
    description:
      "Organize historical observations and visualize changes over time, helping families and professionals have more informed conversations.",
    tag: "DISCOVER",
  },
];

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white text-[#15324f]">
      <section className="relative overflow-hidden bg-[#f5f9fd] px-6 py-28 sm:py-36">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            The AutoSum Platform
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-7xl">
            Turning everyday observations into
            <span className="text-[#3986d7]"> meaningful insights.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            AutoSum is being designed to help families and professionals
            organize behavioral observations, explore patterns, and better
            understand a child's progress over time.
          </p>
          <a
            href="#capabilities"
            className="mt-10 inline-flex rounded-full bg-[#2878d0] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#1765b8]"
          >
            Explore the Platform
          </a>
        </div>
      </section>

      <section id="capabilities" className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Core Capabilities
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Three steps toward a clearer understanding.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              A connected approach to collecting, understanding, and reviewing
              behavioral information.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-600">
                    {item.number}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wider text-blue-700">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-12 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-5 leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f9fd] px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Designed Around Understanding
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Every observation can tell a bigger story.
            </h2>
            <p className="mt-7 leading-8 text-slate-600">
              A single observation offers only a moment in time. When
              observations are organized consistently, patterns and changes
              may become easier to recognize.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              AutoSum aims to bring this information together in one accessible
              experience for families and professionals.
            </p>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-900/5 sm:p-10">
            <p className="text-sm font-semibold text-slate-500">
              CONCEPTUAL DATA OVERVIEW
            </p>
            <div className="mt-8 space-y-7">
              {[
                ["Observation Collection", "01"],
                ["Pattern Exploration", "02"],
                ["Progress Review", "03"],
              ].map(([label, number]) => (
                <div key={number} className="flex items-center gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-sm font-semibold text-blue-700">
                    {number}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{label}</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#65a4e8]"
                        style={{ width: `${Number(number) * 25 + 20}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
              Illustrative concept only. This is not actual product data or a
              functioning analytics feature.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Our Vision
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Better information. More informed conversations.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl leading-8 text-slate-600">
            We envision a future where technology makes behavioral information
            more organized, accessible, and useful for the people supporting
            each child's development.
          </p>
          <a
            href="mailto:hello@aiautosum.com"
            className="mt-10 inline-flex rounded-full bg-[#2878d0] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#1765b8]"
          >
            Contact AutoSum
          </a>
        </div>
      </section>
    </main>
  );
}
