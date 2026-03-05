import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$99",
    period: "/month",
    description: "Perfect for small teams just getting started with AI recruiting.",
    features: [
      "Up to 100 candidates/month",
      "AI voice screening calls",
      "Basic call transcripts",
      "Email notifications",
      "CSV import",
      "1 job role active",
    ],
    cta: "Start Free Trial",
    highlighted: false,
    gradient: "from-gray-50 to-gray-100",
    border: "border-gray-200",
    badge: null,
  },
  {
    name: "Growth",
    price: "$299",
    period: "/month",
    description: "For growing teams that need to scale their recruiting pipeline fast.",
    features: [
      "Up to 500 candidates/month",
      "AI voice screening calls",
      "Full transcripts & AI summaries",
      "Auto interview scheduling",
      "Slack & email notifications",
      "CSV + ATS integration",
      "5 job roles active",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    gradient: "from-violet-600 to-indigo-600",
    border: "border-violet-500",
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with high-volume hiring needs.",
    features: [
      "Unlimited candidates",
      "Custom AI agent voice & persona",
      "Advanced analytics & reporting",
      "Multi-language support",
      "HRIS & ATS integrations",
      "Unlimited job roles",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom compliance setup",
    ],
    cta: "Contact Sales",
    highlighted: false,
    gradient: "from-gray-50 to-gray-100",
    border: "border-gray-200",
    badge: null,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              transparent pricing
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border ${plan.border} overflow-hidden ${
                plan.highlighted ? "shadow-2xl shadow-violet-200 scale-105" : "shadow-sm"
              } transition-all`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-b-lg">
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Header */}
              <div
                className={`p-7 ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-violet-600 to-indigo-600"
                    : "bg-white"
                } ${plan.badge ? "pt-10" : ""}`}
              >
                <div
                  className={`text-sm font-bold uppercase tracking-widest mb-2 ${
                    plan.highlighted ? "text-violet-200" : "text-violet-600"
                  }`}
                >
                  {plan.name}
                </div>
                <div className="flex items-end gap-1 mb-3">
                  <span
                    className={`text-4xl font-black ${
                      plan.highlighted ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-sm mb-1 ${
                        plan.highlighted ? "text-violet-200" : "text-gray-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    plan.highlighted ? "text-violet-100" : "text-gray-500"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="bg-white p-7 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-violet-600" />
                    </div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}

                <div className="pt-4">
                  <a
                    href="#get-started"
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-200"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {plan.highlighted && <Zap className="w-4 h-4" />}
                    {plan.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-gray-400 mt-10">
          All plans include a 14-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
