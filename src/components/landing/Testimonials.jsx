const testimonials = [
  {
    quote:
      "RecruiterAI completely transformed our hiring process. We went from spending 3 hours a day on phone screens to reviewing AI-generated summaries in 20 minutes. Incredible ROI.",
    name: "Sarah Mitchell",
    role: "Head of Talent Acquisition",
    company: "TechScale Inc.",
    avatar: "SM",
    avatarColor: "bg-violet-500",
    stars: 5,
  },
  {
    quote:
      "The AI voice agent sounds incredibly natural. Candidates often don't realize they're talking to an AI until we tell them. The quality of screening has actually improved compared to our human screeners.",
    name: "James Okafor",
    role: "VP of People Operations",
    company: "Nexus Ventures",
    avatar: "JO",
    avatarColor: "bg-indigo-500",
    stars: 5,
  },
  {
    quote:
      "We scaled from 50 to 500 hires per month without adding a single recruiter. RecruiterAI is the only tool that made that possible. The auto-scheduling feature alone saves us 40+ hours a week.",
    name: "Priya Sharma",
    role: "Recruiting Operations Lead",
    company: "GrowthForce",
    avatar: "PS",
    avatarColor: "bg-purple-500",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Loved by{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              recruiting teams
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it — hear from the recruiters who've transformed
            their hiring with RecruiterAI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-7 hover:bg-white/10 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-300 text-sm leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
