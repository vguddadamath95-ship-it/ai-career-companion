export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
      <h1 className="text-xl font-bold text-white">
        AI Career Companion
      </h1>

      <button className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700">
        Start Journey
      </button>
    </nav>
  );
}