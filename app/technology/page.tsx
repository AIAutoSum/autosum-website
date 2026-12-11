
const stages = [
  {
    number: "01",
    title: "Data Collection",
    description:
      "Organize daily observations and relevant behavioral information into a structured format.",
  },
  {
    number: "02",
    title: "AI-Assisted Analysis",
    description:
      "Explore recurring patterns, changes, and relationships within collected information.",
  },
  {
    number: "03",
    title: "Visual Insights",
    description:
      "Present information through accessible summaries and visualizations for easier review.",
  },
  {
    number: "04",
    title: "Human-Centered Decisions",
    description:
      "Support more informed conversations between families and qualified professionals.",
  },
];

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-white text-[#15324f]">
      <section className="relative overflow-hidden bg-[#f5f9fd] px-6 py-28 sm:py-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            AutoSum Technology
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-7xl">
            Technology designed to make behavior data
            <span className="text-[#3986d7]"> more meaningful.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            We are exploring how artificial intelligence and thoughtful data
            design can help families and professionals better understand
            behavioral information.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              How It Works
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              From everyday observations to useful insights.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="rounded-3xl border border-slate-200 p-8 sm:p-10"
              >
                <span className="text-sm font-semibold text-blue-600">
                  STEP {stage.number}
                </span>
                <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {stage.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f9fd] px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Responsible AI
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              AI should support people, not replace them.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Behavioral information is personal and deserves thoughtful
              handling. Privacy, transparency, and responsible data practices
              should be considered from the beginning.
            </p>
            <p>
              AI-generated insights should be treated as informational support,
              not as a diagnosis or a replacement for professional judgment.
            </p>
            <p>
              AutoSum's technology is under development. Its future capabilities
              will need appropriate testing and validation before real-world use.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Building a more thoughtful way to understand behavior.
          </h2>
          <p className="mt-7 leading-8 text-slate-600">
            Follow the development of AutoSum as we explore the intersection
            of AI, behavioral data, and human-centered technology.
          </p>
          <a
            href="mailto:hello@aiautosum.com"
            className="mt-10 inline-flex rounded-full bg-[#2878d0] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#1765b8]"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
