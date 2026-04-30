import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Play, ChevronRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00ff88]/10 blur-[120px] -z-10 rounded-full" />
      
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#00ff88] text-xs font-mono mb-8 uppercase tracking-widest"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Stealth Protocol V3.4 Active</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent"
        >
          Ace Any Live <br /> Coding Round
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          AI-powered assistance that proctoring software can't detect. 
          Solutions delivered instantly to your phone.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Link to="/login" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-transform flex items-center group">
            Start Free Trial
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#how-it-works" className="px-8 py-4 border border-white/10 rounded-full hover:bg-white/5 transition-colors font-medium flex items-center">
            <Play className="mr-2 w-4 h-4 fill-white" />
            Watch Demo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
