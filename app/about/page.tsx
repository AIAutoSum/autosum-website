
const values = [
  {
    number: "01",
    title: "Human-Centered",
    description:
      "Technology should serve people. We believe every child deserves to be understood as an individual, not reduced to a set of numbers.",
  },
  {
    number: "02",
    title: "Responsible AI",
    description:
      "AI should provide helpful information while respecting the importance of professional expertise, human judgment, and individual differences.",
  },
  {
    number: "03",
    title: "Privacy by Design",
    description:
      "Behavioral information is deeply personal. Privacy, security, and responsible data practices should be fundamental to everything we build.",
  },
  {
    number: "04",
    title: "Continuous Learning",
    description:
      "We believe better understanding comes from thoughtful observation, consistent information, and a willingness to keep learning.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#15324f]">
      <section className="relative overflow-hidden bg-[#f5f9fd] px-6 py-28 sm:py-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            About AutoSum
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-7xl">
            Technology with a purpose.
            <span className="text-[#3986d7]"> Understanding with empathy.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            AutoSum is an emerging technology initiative exploring how
            artificial intelligence can make behavioral information more
            organized, accessible, and meaningful for families and professionals.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Mission
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Making everyday observations easier to understand.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              Families and professionals often collect valuable information
              about a child's daily experiences and behaviors. However,
              organizing those observations and recognizing patterns over time
              can be challenging.
            </p>

            <p>
              AutoSum aims to explore a more structured and accessible way to
              bring this information together, helping people have more
              informed conversations about each child's individual needs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f9fd] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Values
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              What guides everything we build.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-3xl border border-blue-100 bg-white p-8 sm:p-10"
              >
                <span className="text-sm font-semibold text-blue-600">
                  {value.number}
                </span>

                <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Looking Ahead
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            A more thoughtful future starts with understanding.
          </h2>

          <p className="mt-7 leading-8 text-slate-600">
            We are at the beginning of this journey. Our goal is to build
            technology that respects individual differences and helps people
            make better use of the information they already have.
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
