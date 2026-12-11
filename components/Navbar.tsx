import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "AI Insights", href: "/dashboard/insights" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2878d0] text-lg font-bold text-white">
            A
          </div>

          <span className="text-xl font-semibold tracking-tight text-[#15324f]">
            AutoSum
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#2878d0]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <a
          href="mailto:hello@aiautosum.com"
          className="rounded-full bg-[#2878d0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1765b8]"
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}
