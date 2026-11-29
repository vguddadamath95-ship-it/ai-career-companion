export default function Features() {
  const features = [
    {
      title: "Career Recommendations",
      description: "Get AI-powered career suggestions based on your skills and interests.",
    },
    {
      title: "Skill Gap Analysis",
      description: "Identify missing skills required for your dream role.",
    },
    {
      title: "Learning Roadmap",
      description: "Receive a personalized learning path with milestones.",
    },
    {
      title: "AI Career Coach",
      description: "Chat with an AI mentor for career guidance.",
    },
  ];

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6"
          >
            <h3 className="text-xl font-semibold mb-3">
              {feature.title}
            </h3>

            <p className="text-slate-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}