const stats = [
  {
    value: "70%",
    label: "Reduction in Time-to-Hire",
    description: "Recruiters using RecruiterAI fill roles 70% faster than traditional methods.",
    gradient: "from-violet-600 to-purple-600",
  },
  {
    value: "10x",
    label: "More Candidates Screened",
    description: "Screen 10x more candidates in the same time without adding headcount.",
    gradient: "from-indigo-600 to-blue-600",
  },
  {
    value: "85%",
    label: "Candidate Show-Up Rate",
    description: "AI-scheduled interviews have an 85% show-up rate vs. 60% industry average.",
    gradient: "from-purple-600 to-pink-600",
  },
  {
    value: "$4,200",
    label: "Saved Per Hire",
    description: "Average cost savings per hire by automating screening and scheduling.",
    gradient: "from-blue-600 to-cyan-600",
  },
];

const logos = [
  "Accenture", "Deloitte", "McKinsey", "Stripe", "Shopify", "Airbnb",
];

export default function Stats() {
  return (
    <section id="stats" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Results
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Numbers that{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              speak for themselves
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Real results from real recruiting teams who automated their hiring pipeline
            with RecruiterAI.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-2xl p-7 bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow group"
            >
              {/* Gradient accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient}`}
              />

              <div
                className={`text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}
              >
                {stat.value}
              </div>
              <div className="text-base font-bold text-gray-900 mb-2">{stat.label}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Trusted By */}
        <div className="text-center">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">
            Trusted by recruiting teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {logos.map((logo) => (
              <div
                key={logo}
                className="text-xl font-black text-gray-200 hover:text-gray-400 transition-colors cursor-default select-none tracking-tight"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
