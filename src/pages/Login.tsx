import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Shield, Lock, Eye, EyeOff } from "lucide-react";

export default function Login({ setIsLoggedIn }: { setIsLoggedIn: (v: boolean) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple localStorage auth as requested
    localStorage.setItem("ghostCoder_user", JSON.stringify({ email, sub: "active" }));
    setIsLoggedIn(true);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-10 rounded-3xl border border-white/10 bg-white/[0.02]"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#00ff88]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#00ff88]/20 text-[#00ff88]">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold">Initialize Node</h2>
          <p className="text-gray-500 text-sm mt-2">Access the stealth interview framework</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Agent Email</label>
            <input 
              type="email" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#00ff88]/50 transition-colors"
              placeholder="operator@ghostcoder.sh"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Secure Key</label>
            <div className="relative">
              <input 
                type={showPass ? "text" : "password"} 
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#00ff88]/50 transition-colors pr-12"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-[#00ff88] text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-95 transition-transform"
          >
            Decrypt Access
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-500 font-light">
          By logging in, you agree to our <a href="#" className="underline">Classified Terms</a> and <a href="#" className="underline">Dossier Privacy</a>.
        </p>
      </motion.div>
    </div>
  );
}
