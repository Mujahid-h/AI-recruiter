import { PhoneCall, CheckCircle2, Clock, TrendingUp, User, Star } from "lucide-react";

const candidates = [
  {
    name: "Alex Johnson",
    role: "Senior Frontend Dev",
    status: "Screened",
    score: 92,
    time: "2 min ago",
    statusColor: "bg-emerald-100 text-emerald-700",
    avatar: "AJ",
    avatarColor: "bg-violet-500",
  },
  {
    name: "Maria Garcia",
    role: "Product Manager",
    status: "Calling...",
    score: null,
    time: "Now",
    statusColor: "bg-blue-100 text-blue-700",
    avatar: "MG",
    avatarColor: "bg-indigo-500",
  },
  {
    name: "David Chen",
    role: "Backend Engineer",
    status: "Scheduled",
    score: 88,
    time: "5 min ago",
    statusColor: "bg-purple-100 text-purple-700",
    avatar: "DC",
    avatarColor: "bg-purple-500",
  },
  {
    name: "Aisha Patel",
    role: "UX Designer",
    status: "Screened",
    score: 95,
    time: "8 min ago",
    statusColor: "bg-emerald-100 text-emerald-700",
    avatar: "AP",
    avatarColor: "bg-pink-500",
  },
];

export default function DashboardPreview() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Dashboard
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Your recruiting command{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              center
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Monitor every candidate in real-time. See who's been called, screened, and
            scheduled — all from one beautiful dashboard.
          </p>
        </div>

        {/* Mock Dashboard */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 rounded-3xl blur-2xl" />

          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden">
            {/* Dashboard Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-slate-400 text-sm font-medium">RecruiterAI Dashboard</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-medium">Live</span>
              </div>
            </div>

            <div className="p-6">
              {/* Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Total Candidates", value: "248", icon: User, color: "text-violet-600", bg: "bg-violet-50" },
                  { label: "Calls Today", value: "47", icon: PhoneCall, color: "text-indigo-600", bg: "bg-indigo-50" },
                  { label: "Screened", value: "31", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Avg. Score", value: "87%", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center mb-2`}>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div className="text-xl font-black text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Candidate Table */}
              <div className="rounded-xl border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-100">
                  <span className="text-sm font-semibold text-gray-700">Recent Candidates</span>
                  <span className="text-xs text-violet-600 font-medium cursor-pointer hover:underline">View all →</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {candidates.map((c) => (
                    <div key={c.name} className="px-4 py-3.5 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                      {/* Avatar */}
                      <div className={`w-9 h-9 rounded-full ${c.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                        {c.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 truncate">{c.name}</div>
                        <div className="text-xs text-gray-500 truncate">{c.role}</div>
                      </div>

                      {/* Status */}
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${c.statusColor}`}>
                        {c.status}
                      </span>

                      {/* Score */}
                      <div className="flex items-center gap-1 flex-shrink-0 w-16 justify-end">
                        {c.score ? (
                          <>
                            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm font-bold text-gray-900">{c.score}</span>
                          </>
                        ) : (
                          <div className="flex gap-0.5">
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"
                                style={{ animationDelay: `${i * 0.15}s` }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Time */}
                      <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0 w-16 justify-end">
                        <Clock className="w-3 h-3" />
                        {c.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
