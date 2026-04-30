import { Link, useNavigate } from "react-router-dom";
import { Shield, ChevronRight, User, LogOut } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface NavbarProps {
  isLoggedIn: boolean;
  setIsLoggedIn: Dispatch<SetStateAction<boolean>>;
}

export default function Navbar({ isLoggedIn, setIsLoggedIn }: NavbarProps) {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem("ghostCoder_user");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl px-6">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-[#00ff88] rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
            <Shield className="text-black w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter">GHOSTCODER</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
          <a href="/#how-it-works" className="hover:text-white transition-colors">Protocol</a>
          <a href="/#pricing" className="hover:text-white transition-colors">Access</a>
          <a href="#" className="hover:text-white transition-colors">Docs</a>
        </div>

        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="text-sm font-medium hover:text-[#00ff88] transition-colors flex items-center">
                <User className="w-4 h-4 mr-2" />
                Console
              </Link>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="px-6 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors text-sm font-semibold flex items-center">
              Login
              <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
