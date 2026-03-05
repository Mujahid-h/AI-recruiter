import { ArrowRight, Upload, PhoneCall, CalendarCheck } from "lucide-react";

export default function CTA() {
  return (
    <section id="get-started" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-12 sm:p-16 text-center shadow-2xl shadow-violet-200">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="relative z-10">
            {/* Mini flow icons */}
            <div className="flex items-center justify-center gap-4 mb-8">
              {[Upload, PhoneCall, CalendarCheck].map((Icon, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {i < 2 && (
                    <ArrowRight className="w-4 h-4 text-white/40" />
                  )}
                </div>
              ))}
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 leading-tight">
              Ready to automate your
              <br />
              recruiting pipeline?
            </h2>
            <p className="text-lg text-violet-100 max-w-xl mx-auto mb-10 leading-relaxed">
              Join 500+ recruiting teams who save 20+ hours per week with RecruiterAI.
              Start your free 14-day trial today — no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="group flex items-center gap-2 bg-white text-violet-700 font-bold px-8 py-4 rounded-2xl hover:bg-violet-50 transition-all shadow-lg text-base"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all text-base"
              >
                Book a Demo
              </a>
            </div>

            <p className="text-violet-200 text-sm mt-6">
              14-day free trial · No credit card · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
