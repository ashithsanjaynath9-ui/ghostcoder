import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Lightbulb, Code2, Flame, Trash2, Smartphone, Shield, Zap, RefreshCw } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export default function LiveAssistant() {
  const [problem, setProblem] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<"approach" | "code" | "pseudo">("approach");
  const [lastCheck, setLastCheck] = useState<number>(Date.now());

  // Polling for problem from local API or localStorage bridge
  useEffect(() => {
    const poll = setInterval(() => {
      const stored = localStorage.getItem("ghostCoder_currentProblem");
      if (stored) {
        setProblem(JSON.parse(stored));
      }
      setLastCheck(Date.now());
    }, 3000);

    return () => clearInterval(poll);
  }, []);

  const panic = () => {
    localStorage.removeItem("ghostCoder_currentProblem");
    setProblem(null);
  };

  if (!problem) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 rounded-3xl bg-[#00ff88]/5 flex items-center justify-center mb-8 border border-[#00ff88]/10">
          <Smartphone className="w-12 h-12 text-[#00ff88]/30 animate-pulse" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Bridge Established</h1>
        <p className="text-gray-500 font-light text-sm max-w-[240px] leading-relaxed">
          Waiting for problem extraction from your browser extension. Stay alert.
        </p>
        
        <div className="mt-12 flex items-center space-x-2 text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em]">
          <RefreshCw className="w-3 h-3 animate-spin" />
          <span>Last Poll: {new Date(lastCheck).toLocaleTimeString()}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col overflow-hidden">
      {/* Top Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-black/40 backdrop-blur-2xl shrink-0">
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-[#00ff88] fill-[#00ff88]" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#00ff88]">Live Assistant</span>
        </div>
        <button 
          onClick={panic}
          className="flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-transform"
        >
          <Flame className="w-3 h-3" />
          <span>Panic</span>
        </button>
      </div>

      {/* Nav Tabs */}
      <div className="flex border-b border-white/5 bg-black/20 shrink-0">
        {[
          { id: "approach", icon: Lightbulb, label: "Approach" },
          { id: "pseudo", icon: Terminal, label: "Pseudo" },
          { id: "code", icon: Code2, label: "Solution" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setView(tab.id as any)}
            className={`flex-1 py-4 flex flex-col items-center justify-center space-y-1 relative transition-colors ${view === tab.id ? 'text-[#00ff88]' : 'text-gray-500'}`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
            {view === tab.id && (
              <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ff88]" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-grow overflow-y-auto p-6 font-light leading-relaxed text-sm text-gray-300">
        <AnimatePresence mode="wait">
          {view === "approach" && (
            <motion.div 
              key="approach"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <h4 className="text-[#00ff88] text-[10px] font-bold uppercase mb-2 tracking-widest">Crucial Hint</h4>
                <p>{problem.hint || "Analyze the constraints. O(n) is possible using a hash map for lookups."}</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-semibold">The Logic</h4>
                <p className="text-gray-400">{problem.approach || "1. Create a frequency map to store visited elements.\n2. Iterate through the array once.\n3. Search for (target - current) in the map."}</p>
              </div>
            </motion.div>
          )}

          {view === "pseudo" && (
            <motion.div 
              key="pseudo"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-mono text-xs bg-white/[0.02] p-4 rounded-xl border border-white/5 whitespace-pre-wrap leading-loose"
            >
              {problem.pseudo || "function solve(arr, t):\n  m = empty map\n  for i, v in arr:\n    rem = t - v\n    if rem in m: return [m[rem], i]\n    m[v] = i"}
            </motion.div>
          )}

          {view === "code" && (
            <motion.div 
              key="code"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="relative"
            >
              <div className="font-mono text-xs bg-[#050505] p-5 rounded-2xl border border-white/10 overflow-x-auto shadow-2xl">
                <code className="text-[#00ff88]/80 leading-relaxed block">
                  {problem.solution || `// Optimal Approach
function solve(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}`}
                </code>
              </div>
              <div className="mt-8 p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 text-yellow-200/60 text-[10px] leading-relaxed">
                <Shield className="w-3 h-3 mb-2" />
                DO NOT COPY PASTE. Type it out manually with intentional breaks to mimic natural coding behavior and avoid detection.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Status */}
      <div className="h-12 bg-black/60 px-6 flex items-center justify-center border-t border-white/5 shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-ping" />
          <span className="text-[9px] font-mono uppercase text-gray-500 tracking-[0.3em]">Encrypted Bridge Stable</span>
        </div>
      </div>
    </div>
  );
}
