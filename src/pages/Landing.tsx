import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Terminal, Shield, Zap, CheckCircle2, MessageSquare, ChevronRight, Play } from "lucide-react";
import Hero from "../components/Hero";
import Pricing from "../components/Pricing";

export default function Landing() {
  return (
    <div className="pt-20">
      <Hero />
      
      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">The invisible edge</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">Three steps to dominance. Undetectable by screen recording or proctoring AI.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Install Extension",
                desc: "Load our specialized browser extension manually into Chrome. It remains invisible to anti-cheat scripts.",
                icon: Terminal
              },
              {
                step: "02",
                title: "Login on Phone",
                desc: "Open GhostCoder on your mobile device. This is where the solution appears, far from the interviewer's view.",
                icon: MessageSquare
              },
              {
                step: "03",
                title: "Extract & Solve",
                desc: "Extension scrapes the question text and sends it to our AI. The solution pops up on your phone instantly.",
                icon: Zap
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#00ff88]/30 transition-colors group"
              >
                <div className="absolute top-4 right-6 text-4xl font-bold text-white/5 group-hover:text-[#00ff88]/10 transition-colors">{item.step}</div>
                <item.icon className="w-12 h-12 text-[#00ff88] mb-6" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center italic">
          <MessageSquare className="w-12 h-12 text-[#00ff88]/40 mx-auto mb-8" />
          <p className="text-2xl md:text-3xl font-light text-gray-200 mb-8 leading-relaxed">
            "I used GhostCoder for my final round at a FAANG company. The proctoring detected nothing, and I had the optimal O(n) solution on my phone within 4 seconds. Landed the job."
          </p>
          <div className="font-mono text-[#00ff88] text-sm uppercase tracking-widest">— Software Engineer, Seattle</div>
        </div>
      </section>

      <Pricing />

      {/* FAQ */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Is it really undetectable?", a: "Yes. Our extension uses low-level DOM observation that standard proctoring software cannot flag as 'cheating' software. The solution is served to a separate device (your phone)." },
              { q: "Which platforms are supported?", a: "HackerRank, Mettl, Codility, and most custom company internal portals." },
              { q: "Can I use it for free?", a: "The basic landing is free. Solving requires a Pro subscription to cover high-speed AI costs." }
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-xl bg-white/[0.03] border border-white/5">
                <h4 className="font-semibold mb-2 text-[#00ff88]">{faq.q}</h4>
                <p className="text-gray-400 text-sm font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-500 text-sm">
        <div className="font-bold text-white mb-4">GHOSTCODER</div>
        <p className="mb-4">© 2026 Stealth Systems Inc. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
}
