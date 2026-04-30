import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Copy, Download, RefreshCw, Smartphone, Monitor, ShieldCheck, Zap } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [status, setStatus] = useState("Pro Active");

  useEffect(() => {
    const u = localStorage.getItem("ghostCoder_user");
    if (u) setUser(JSON.parse(u));
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="pt-28 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome, Operator</h1>
            <p className="text-gray-400 font-light">System online. All protocols green.</p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center space-x-3 px-6 py-3 rounded-2xl border border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]">
            <Zap className="w-5 h-5 fill-[#00ff88]" />
            <span className="font-mono font-bold tracking-tight">{status}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Extension Setup */}
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400">
                  <Monitor className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Extension Installation</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold border border-white/10 shrink-0 mt-1">1</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Download Manual Package</h4>
                    <p className="text-sm text-gray-500 mb-3">Chrome Web Store blocked our stealth protocol. You must load it manually.</p>
                    <button className="flex items-center space-x-2 text-sm text-[#00ff88] hover:underline">
                      <Download className="w-4 h-4" />
                      <span>ghostcoder-ext-v3.4.zip</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold border border-white/10 shrink-0 mt-1">2</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Enable Developer Mode</h4>
                    <p className="text-sm text-gray-500">Navigate to <code className="bg-white/10 px-2 py-0.5 rounded">chrome://extensions</code> and toggle the switch in the top right.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold border border-white/10 shrink-0 mt-1">3</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Load Unpacked</h4>
                    <p className="text-sm text-gray-500">Unzip the package, click "Load unpacked" in Chrome, and select the folder.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#00ff88]/20 flex items-center justify-center border border-[#00ff88]/30 text-[#00ff88]">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Phone Live Bridge</h3>
              </div>
              <p className="text-gray-400 mb-8 max-w-xl font-light leading-relaxed">
                Open this URL on your mobile device. All extracted codes and solutions will appear there in real-time. Do not close this tab on your PC.
              </p>
              
              <div className="flex items-center space-x-2 bg-black/50 p-4 rounded-2xl border border-white/5">
                <span className="flex-grow font-mono text-sm overflow-hidden text-ellipsis whitespace-nowrap opacity-50">
                  {window.location.origin}/live
                </span>
                <button 
                  onClick={() => copyToClipboard(`${window.location.origin}/live`)}
                  className="p-2 hover:text-[#00ff88] transition-colors"
                >
                  <Copy className="w-5 h-5" />
                </button>
                <a 
                  href="/live" 
                  target="_blank"
                  className="px-6 py-2 bg-[#00ff88] text-black text-sm font-bold rounded-xl flex items-center"
                >
                  Launch
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* User Stats/Sidebar */}
          <div className="space-y-8">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm uppercase tracking-widest font-bold text-gray-500 mb-6 font-mono">Agent Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-sm text-gray-400">Total Clears</span>
                  <span className="font-mono text-[#00ff88]">12</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-sm text-gray-400">Data Integrity</span>
                  <span className="font-mono text-[#00ff88]">99.8%</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-gray-400">Next Renewal</span>
                  <span className="font-mono text-gray-200">May 30, 2026</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3 border border-white/10 rounded-2xl text-sm font-bold hover:bg-white/5 transition-colors">
                Manage Subscription
              </button>
            </div>

            <div className="p-8 rounded-3xl border border-[#00ff88]/20 bg-[#00ff88]/[0.02]">
              <div className="flex items-center space-x-3 mb-4 text-[#00ff88]">
                <ShieldCheck className="w-6 h-6" />
                <h3 className="font-bold">System Advisory</h3>
              </div>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Always ensure your phone screen brightness is low during physical proctoring rounds. Use the "Panic" button to instantly wipe all technical data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
