import { Upload, Settings2, PhoneCall, ClipboardList, CalendarCheck, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Import Your Candidates",
    description:
      "Upload a CSV or Excel file with candidate details — name, phone number, role applied for, and any custom fields. You can also connect directly to your ATS like Greenhouse, Lever, or Workday.",
    color: "violet",
    tags: ["CSV Upload", "ATS Integration", "Bulk Import"],
  },
  {
    number: "02",
    icon: Settings2,
    title: "Configure Your AI Agent",
    description:
      "Set up your AI agent with your company name, job description, screening questions, and scoring criteria. Choose the call schedule, language, and tone that fits your brand.",
    color: "indigo",
    tags: ["Custom Questions", "Scoring Rules", "Brand Voice"],
  },
  {
    number: "03",
    icon: PhoneCall,
    title: "AI Calls Each Candidate",
    description:
      "The AI voice agent automatically dials each candidate, introduces itself as your company's recruiting assistant, and conducts a natural, conversational screening interview.",
    color: "purple",
    tags: ["Natural Voice", "Multi-language", "Auto Retry"],
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Review Screening Results",
    description:
      "Access full call transcripts, AI-generated summaries, candidate scores, and sentiment analysis. Filter and sort candidates by score to quickly identify top talent.",
    color: "blue",
    tags: ["Transcripts", "AI Scoring", "Sentiment Analysis"],
  },
  {
    number: "05",
    icon: CalendarCheck,
    title: "Auto-Schedule Interviews",
    description:
      "Qualified candidates receive an automated follow-up with available interview slots synced to your team's Google or Outlook calendar. Candidates self-book in seconds.",
    color: "emerald",
    tags: ["Google Calendar", "Outlook Sync", "Self-Booking"],
  },
  {
    number: "06",
    icon: CheckCircle2,
    title: "Hire the Best Talent",
    description:
      "Your team meets only pre-screened, interview-ready candidates. Reduce time-to-hire by up to 70% and focus your energy on making great hiring decisions.",
    color: "orange",
    tags: ["70% Faster", "Better Quality", "Less Admin"],
  },
];

const colorMap = {
  violet: {
    number: "text-violet-600",
    bg: "bg-violet-50",
    icon: "text-violet-600",
    border: "border-violet-200",
    tag: "bg-violet-100 text-violet-700",
    line: "bg-violet-200",
  },
  indigo: {
    number: "text-indigo-600",
    bg: "bg-indigo-50",
    icon: "text-indigo-600",
    border: "border-indigo-200",
    tag: "bg-indigo-100 text-indigo-700",
    line: "bg-indigo-200",
  },
  purple: {
    number: "text-purple-600",
    bg: "bg-purple-50",
    icon: "text-purple-600",
    border: "border-purple-200",
    tag: "bg-purple-100 text-purple-700",
    line: "bg-purple-200",
  },
  blue: {
    number: "text-blue-600",
    bg: "bg-blue-50",
    icon: "text-blue-600",
    border: "border-blue-200",
    tag: "bg-blue-100 text-blue-700",
    line: "bg-blue-200",
  },
  emerald: {
    number: "text-emerald-600",
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
    border: "border-emerald-200",
    tag: "bg-emerald-100 text-emerald-700",
    line: "bg-emerald-200",
  },
  orange: {
    number: "text-orange-600",
    bg: "bg-orange-50",
    icon: "text-orange-600",
    border: "border-orange-200",
    tag: "bg-orange-100 text-orange-700",
    line: "bg-orange-200",
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            From import to hire in{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              6 simple steps
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Our end-to-end recruiting automation handles every touchpoint from first
            contact to interview booking.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => {
            const c = colorMap[step.color];
            return (
              <div
                key={step.number}
                className="relative bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow group"
              >
                {/* Step number */}
                <div className={`text-5xl font-black ${c.number} opacity-10 absolute top-5 right-6 select-none`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-5`}>
                  <step.icon className={`w-6 h-6 ${c.icon}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{step.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
