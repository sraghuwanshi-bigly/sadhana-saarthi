import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-sand bg-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone">
          © {new Date().getFullYear()} Sadhana Saarthi. Classical Hatha Yoga.
        </p>
        <nav aria-label="Footer navigation">
          <ul role="list" className="flex gap-4">
            <li>
              <Link
                href="/login"
                className="text-sm text-brown hover:text-saffron focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="text-sm text-brown hover:text-saffron focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
              >
                Sign up
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
