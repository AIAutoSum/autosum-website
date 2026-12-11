
const features = [
  {
    number: "01",
    title: "Observe",
    description:
      "Capture meaningful behavioral observations through a more organized and accessible workflow.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Explore patterns and trends with AI-assisted behavioral data analysis.",
  },
  {
    number: "03",
    title: "Discover",
    description:
      "Turn everyday observations into insights that support informed decisions.",
  },
];

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#142D4E]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F8FE] via-white to-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 top-60 h-[400px] w-[400px] rounded-full bg-sky-100/50 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-24 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-32">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-medium text-[#2878D0] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              A New Perspective on Behavioral Insights
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#142D4E] sm:text-6xl lg:text-[68px]">
              Understand
              <br />
              Behavior.
              <br />
              <span className="text-[#2878D0]">
                Discover Progress.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-slate-500">
              Bringing AI-assisted behavioral insights into everyday care.
              Helping families and professionals better understand behavior
              and recognize meaningful patterns.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#product"
                className="rounded-full bg-[#2878D0] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-[#1765B9]"
              >
                Explore AutoSum →
              </a>
              <a
                href="#about"
                className="rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-[#142D4E] transition hover:border-blue-300 hover:bg-blue-50"
              >
                Our Vision
              </a>
            </div>

            <p className="mt-8 text-xs tracking-wide text-slate-400">
              BUILT AROUND PEOPLE. POWERED BY TECHNOLOGY.
            </p>
          </div>

          {/* Abstract AI visualization */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
            <div className="absolute inset-5 rounded-full bg-gradient-to-br from-blue-100 via-sky-50 to-white blur-2xl" />
            <div className="absolute inset-10 rounded-full border border-blue-100/80" />
            <div className="absolute inset-20 rounded-full border border-blue-200/70" />
            <div className="absolute inset-32 rounded-full border border-blue-200/60" />

            <div className="absolute h-64 w-64 rounded-full bg-gradient-to-br from-[#DCEEFF] via-[#B5DAFF] to-[#6FADEB] opacity-80 blur-2xl" />

            <div className="relative flex h-48 w-48 items-center justify-center rounded-[48px] border border-white/80 bg-gradient-to-br from-white/90 to-blue-100/80 shadow-[0_25px_80px_rgba(40,120,208,0.18)] backdrop-blur-xl sm:h-56 sm:w-56">
              <svg viewBox="0 0 160 160" fill="none" className="h-32 w-32 sm:h-40 sm:w-40">
                <path
                  d="M15 80h22l13-30 20 62 18-49 13 17h44"
                  stroke="#2878D0"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="70" cy="112" r="5" fill="#70B6F4" />
                <circle cx="115" cy="80" r="5" fill="#70B6F4" />
              </svg>
            </div>

            <div className="absolute right-0 top-20 rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-blue-100/60 backdrop-blur">
              <div className="text-xs text-slate-400">Data Insights</div>
              <div className="mt-1 text-lg font-semibold text-[#2878D0]">
                AI-assisted
              </div>
              <div className="mt-1 text-xs text-slate-400">
                Discover patterns
              </div>
            </div>

            <div className="absolute bottom-16 left-0 rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-blue-100/60 backdrop-blur">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                <span className="text-xs font-medium text-slate-500">
                  Behavioral Insights
                </span>
              </div>
              <div className="mt-3 flex h-8 items-end gap-1">
                {[12, 20, 15, 28, 19, 32, 25, 36, 28, 40, 33, 46].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="w-2 rounded-full bg-gradient-to-t from-blue-300 to-blue-500"
                      style={{ height: `${height}px` }}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="about" className="border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2878D0]">
            Our Vision
          </p>
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Every behavior tells a story.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-500">
            Understanding behavior takes time, observation, and meaningful
            information. AutoSum explores how technology can make that
            understanding more accessible.
          </p>
        </div>
      </section>

      {/* Product */}
      <section id="product" className="bg-[#F7FAFE] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2878D0]">
              The AutoSum Approach
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              From observation
              <br />
              to understanding.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-500">
              A thoughtful approach to collecting, organizing, and exploring
              behavioral information.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60"
              >
                <span className="text-sm font-semibold tracking-widest text-[#2878D0]">
                  {feature.number}
                </span>
                <h3 className="mt-8 text-2xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2878D0]">
              Technology With Purpose
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Intelligence designed around people.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-500">
              We are exploring the potential of artificial intelligence,
              computer vision, and data analytics to help organize behavioral
              observations and reveal useful patterns.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#2878D0] transition hover:gap-3"
            >
              Discover our vision <span>→</span>
            </a>
          </div>

          <div className="rounded-[32px] bg-gradient-to-br from-[#EAF4FF] via-[#F5F9FF] to-[#DCEEFF] p-8 sm:p-12">
            <div className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-xl shadow-blue-100/50 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Insight Overview</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600">
                  Concept
                </span>
              </div>
              <div className="mt-8 flex h-36 items-end justify-between gap-3">
                {[35, 55, 43, 70, 58, 85, 65, 95, 75, 100, 80, 90].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-[#70AEEB] to-[#2878D0]"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
              <div className="mt-4 flex justify-between text-xs text-slate-400">
                <span>Observation</span>
                <span>Patterns</span>
                <span>Insights</span>
              </div>
            </div>
            <p className="mt-5 text-center text-xs text-slate-400">
              Illustrative interface concept — not actual product data.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#12345A] py-24 text-center sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Let&apos;s Connect
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            A clearer understanding starts here.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100/70">
            We believe better insights can help create better conversations
            about behavioral progress.
          </p>
          <a
            href="mailto:hello@aiautosum.com"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#12345A] transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Contact AutoSum
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 text-sm text-slate-400 sm:flex-row lg:px-10">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2878D0] text-white">
              <span className="text-xs font-bold">A</span>
            </div>
            <span className="font-semibold text-[#142D4E]">AutoSum</span>
          </div>
          <p>© <CopyrightYear /> AutoSum. All rights reserved.</p>
          <p>Technology with purpose.</p>
        </div>
      </footer>
    </main>
  );
}
