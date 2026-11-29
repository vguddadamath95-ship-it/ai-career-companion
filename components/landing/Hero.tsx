import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-32">
      <h1 className="text-6xl font-bold">
        AI Career Companion
      </h1>

      <p className="mt-4 text-xl text-slate-300 text-center max-w-2xl">
        Discover career paths, identify skill gaps,
        generate personalized learning roadmaps,
        and grow your career with AI.
      </p>

      <Link
        href="/onboarding"
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 hover:bg-blue-700 inline-block"
      >
        Get Started
      </Link>
    </section>
  );
}