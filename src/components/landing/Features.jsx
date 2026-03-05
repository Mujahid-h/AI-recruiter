import {
  Upload,
  PhoneCall,
  Brain,
  CalendarCheck,
  FileText,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Bulk Candidate Import",
    description:
      "Upload CSV, Excel, or connect your ATS. Import hundreds of candidates in seconds with smart field mapping.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    icon: PhoneCall,
    title: "Automated AI Voice Calls",
    description:
      "Our natural-sounding AI agent calls each candidate at the optimal time, introducing your company and role.",
    color: "from-indigo-500 to-blue-600",
    bg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: Brain,
    title: "Intelligent Screening",
    description:
      "AI conducts structured interviews, asks role-specific questions, and evaluates responses in real-time.",
    color: "from-purple-500 to-pink-600",
    bg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: CalendarCheck,
    title: "Auto Interview Scheduling",
    description:
      "Qualified candidates are automatically offered interview slots based on your team's live calendar availability.",
    color: "from-blue-500 to-cyan-600",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: FileText,
    title: "Detailed Call Transcripts",
    description:
      "Every conversation is transcribed, summarized, and scored so you can review key insights at a glance.",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Recruiting Analytics",
    description:
      "Track pipeline velocity, screening pass rates, and time-to-hire with a real-time analytics dashboard.",
    color: "from-orange-500 to-amber-600",
    bg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    icon: Shield,
    title: "Compliance & Privacy",
    description:
      "GDPR and CCPA compliant. Candidates are informed they're speaking with an AI agent before the call begins.",
    color: "from-rose-500 to-red-600",
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    icon: Zap,
    title: "Instant Notifications",
    description:
      "Get real-time Slack, email, or SMS alerts when a candidate completes screening or books an interview.",
    color: "from-yellow-500 to-orange-600",
    bg: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              automate hiring
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            RecruiterAI handles the repetitive parts of recruiting so your team can focus
            on building relationships with top talent.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>

              {/* Hover gradient border */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
