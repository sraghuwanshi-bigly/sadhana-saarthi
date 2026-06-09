import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <section className="text-center">
        <h1 className="font-display text-5xl font-semibold text-brown sm:text-6xl">
          Classical Hatha Yoga for the Modern Seeker
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-stone">
          Personalized programs, authentic teachers, and AI-guided sadhana support —
          rooted in the Isha tradition.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/programs/48-day"
            className={cn(buttonVariants())}
            aria-label="Explore our yoga programs"
          >
            Explore Programs
          </Link>
          <Link
            href="/teachers"
            className={cn(buttonVariants({ variant: "outline" }))}
            aria-label="Meet our teachers"
          >
            Meet Our Teachers
          </Link>
        </div>
      </section>
    </div>
  );
}
