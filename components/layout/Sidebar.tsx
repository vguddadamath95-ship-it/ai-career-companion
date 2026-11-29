import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-6">
      <h2 className="text-2xl font-bold mb-8">
        AI Career Companion
      </h2>

      <nav className="space-y-4">
        <Link href="/dashboard" className="block">
          Dashboard
        </Link>

        <Link href="/onboarding" className="block">
          Onboarding
        </Link>

        <Link href="/progress" className="block">
          Progress
        </Link>

        <Link href="/coach" className="block">
          AI Coach
        </Link>
      </nav>
    </aside>
  );
}