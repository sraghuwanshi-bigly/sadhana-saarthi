import Link from "next/link";

const navLinks = [
  { href: "/programs/48-day", label: "Programs" },
  { href: "/teachers", label: "Teachers" },
  { href: "/trips", label: "Trips" },
  { href: "/community", label: "Community" },
] as const;

export function Header() {
  return (
    <header className="border-b border-sand bg-ivory">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-display text-2xl font-semibold text-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
        >
          Sadhana Saarthi
        </Link>
        <nav aria-label="Main site navigation">
          <ul role="list" className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded text-sm font-medium text-brown hover:text-saffron focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
