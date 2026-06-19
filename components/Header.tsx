import Link from "next/link";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/blog", label: "BLOG" },
  { href: "/portfolio", label: "PORTFOLIO" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-nikkeiBlue text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Link
          href="/"
          className="text-xl font-black italic tracking-wide transition-opacity hover:opacity-75"
        >
          EHARA
        </Link>
        <div className="flex items-center gap-4 text-xs font-black tracking-[0.18em] sm:gap-7 md:text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b-2 border-white pb-1 transition-opacity hover:opacity-70"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
