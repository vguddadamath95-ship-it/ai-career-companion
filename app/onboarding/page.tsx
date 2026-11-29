export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Student Profile
        </h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full rounded-lg bg-slate-900 p-3"
          />

          <input
            type="text"
            placeholder="Education"
            className="w-full rounded-lg bg-slate-900 p-3"
          />

          <input
            type="text"
            placeholder="Skills (comma separated)"
            className="w-full rounded-lg bg-slate-900 p-3"
          />

          <input
            type="text"
            placeholder="Interests"
            className="w-full rounded-lg bg-slate-900 p-3"
          />

          <input
            type="text"
            placeholder="Career Goal"
            className="w-full rounded-lg bg-slate-900 p-3"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3"
          >
            Generate Career Plan
          </button>
        </form>
      </div>
    </main>
  );
}