import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "₹2,999",
      period: "/month",
      desc: "Perfect for entry-level roles",
      features: ["Standard AI Model", "2 Interviews / Month", "HackerRank Support", "6s Response Time"],
      cta: "Choose Basic",
      popular: false
    },
    {
      name: "Professional",
      price: "₹4,999",
      period: "/month",
      desc: "For seniors & lead roles",
      features: ["Gemini 1.5 Pro (Sota)", "Unlimited Interviews", "All Platforms Supported", "Sub-3s Response Time", "Architecture Diagrams"],
      cta: "Go Unlimited",
      popular: true
    }
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Invest in your career</h2>
          <p className="text-gray-400 font-light">One month's subscription, one lifetime opportunity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-[#00ff88] bg-[#00ff88]/[0.02]' : 'border-white/10 bg-white/[0.01]'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00ff88] text-black text-[10px] font-bold rounded-full uppercase tracking-tighter">
                  Most Preferred
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 font-light mb-6">{plan.desc}</p>
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-12 flex-grow">
                {plan.features.map((feat, j) => (
                  <div key={j} className="flex items-start space-x-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-[#00ff88] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <Link 
                to="/login"
                className={`w-full py-4 rounded-2xl text-center font-bold transition-all ${plan.popular ? 'bg-[#00ff88] text-black hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]' : 'bg-white/5 hover:bg-white/10'}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
