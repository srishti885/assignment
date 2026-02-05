import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Layout, ArrowRight, Zap, Shield, Globe, MousePointer2, FileText, CheckCircle, Clock, Search, Plus, Bell, Hash, MoreVertical, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#0F1115] text-white font-sans selection:bg-primary/30 overflow-x-hidden">
      
      {/* --- BG ANIMATED GLOWS --- */}
      <div className="fixed top-[-10%] left-[-10%] w-[700px] h-[700px] bg-purple-600/20 rounded-full blur-[150px] -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[150px] -z-10 animate-bounce duration-[15s]"></div>
      <div className="fixed top-[20%] right-[20%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse delay-700"></div>

      {/* --- GLASS NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform">
              <Layout size={24} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">NoteStack</span>
          </div>
        </div>

        <div className="flex items-center gap-6 md:gap-10">
          <div className="hidden md:flex gap-8 text-sm font-bold">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link>
          </div>
          <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>
          <div className="flex items-center gap-6">
            <Link to="/login" className="hidden sm:block text-sm font-bold text-gray-400 hover:text-white transition">Login</Link>
            <Link to="/signup" className="bg-primary px-6 py-2.5 rounded-2xl font-black text-sm shadow-xl shadow-purple-500/30 hover:scale-105 transition active:scale-95">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="relative pt-44 pb-20 px-6 max-w-7xl mx-auto">
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mx-auto animate-bounce duration-[3s]">
              <Sparkles className="text-primary" size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Next-Gen Workspace</span>
            </div>
            
            <h1 className="text-6xl md:text-[120px] font-black tracking-tighter leading-[0.85] bg-gradient-to-b from-white via-white to-gray-600 bg-clip-text text-transparent">
              Think. <br /> <span className="italic font-serif text-primary">Organize.</span>
            </h1>
            
            <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-400 font-medium leading-relaxed">
              Capture your brilliant ideas in a glass-morphic interface designed for clarity and speed. 
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/signup" className="group bg-white text-black px-10 py-5 rounded-[28px] font-black text-xl flex items-center gap-3 hover:bg-primary hover:text-white transition-all shadow-2xl hover:-translate-y-1">
                Get Started Free <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="flex items-center gap-2 text-gray-400 font-bold hover:text-white transition group">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
                  <MousePointer2 size={18} className="text-primary" />
                </div>
                Watch Demo
              </button>
            </div>
            
            {/* --- PREMIUM CONTENT-RICH MOCKUP --- */}
            <div className="mt-32 relative group">
              <div className="absolute -inset-4 bg-primary/20 blur-[100px] rounded-[50px] opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              
              <div className="relative max-w-6xl mx-auto aspect-[16/9] bg-[#161920]/90 backdrop-blur-2xl border border-white/10 rounded-[40px] overflow-hidden shadow-2xl flex text-left">
                
                {/* Sidebar with Navigation Items */}
                <div className="w-72 border-r border-white/5 p-8 space-y-8 hidden md:block bg-black/40">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.3)]"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.3)]"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]"></div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-2">Personal</p>
                    <div className="flex items-center gap-3 bg-primary text-white p-3 rounded-2xl shadow-lg shadow-primary/20">
                      <FileText size={18} /> <span className="text-sm font-bold">All Notes</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400 p-3 hover:bg-white/5 rounded-2xl transition">
                      <Hash size={18} /> <span className="text-sm font-bold">Project Alpha</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-10">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-2">Storage</p>
                    <div className="px-2 space-y-2">
                       <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full w-[65%] bg-primary rounded-full"></div>
                       </div>
                       <p className="text-[10px] font-medium text-gray-500">6.5GB of 10GB used</p>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-10 flex flex-col">
                   <div className="flex justify-between items-start mb-10">
                      <div>
                        <h3 className="text-2xl font-black tracking-tight mb-1">My Notes</h3>
                        <p className="text-sm text-gray-500 font-medium italic">"Creativity is intelligence having fun."</p>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition">
                           <Search size={20} />
                        </div>
                        <div className="bg-primary px-5 h-12 rounded-2xl flex items-center gap-2 font-black text-sm shadow-lg shadow-primary/20 hover:scale-105 transition cursor-pointer">
                           <Plus size={18} /> Create New
                        </div>
                      </div>
                   </div>

                   {/* Grid of Note Cards */}
                   <div className="grid grid-cols-2 gap-6 flex-1">
                      <div className="bg-white/[0.03] border border-white/10 rounded-[32px] p-6 space-y-4 group/card hover:bg-white/[0.06] transition duration-500 relative">
                         <div className="flex justify-between">
                            <div className="px-3 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-black rounded-full uppercase">Ideas</div>
                            <MoreVertical size={16} className="text-gray-600" />
                         </div>
                         <h4 className="font-black text-lg">Next Big App Concept</h4>
                         <p className="text-sm text-gray-500 line-clamp-2 font-medium">Build a decentralized note taking app with glassmorphic UI components and real-time sync...</p>
                         <div className="pt-4 flex items-center gap-2 text-[10px] text-gray-600 font-bold uppercase tracking-wider">
                            <Clock size={12} /> 2 mins ago
                         </div>
                      </div>

                      <div className="bg-white/[0.01] border border-white/5 border-dashed rounded-[32px] p-6 flex flex-col justify-center items-center text-center space-y-4 opacity-50 group-hover:opacity-100 transition">
                         <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                            <Zap size={20} className="text-primary" />
                         </div>
                         <div className="space-y-1">
                            <div className="h-2 w-24 bg-white/10 rounded-full mx-auto"></div>
                            <div className="h-2 w-16 bg-white/5 rounded-full mx-auto"></div>
                         </div>
                      </div>
                   </div>

                   {/* Bottom Floating Stats Bar */}
                   <div className="mt-8 bg-black/40 border border-white/5 p-4 rounded-3xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                           {[1,2,3].map(i => <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#161920] bg-gray-800`}></div>)}
                        </div>
                        <p className="text-xs font-bold text-gray-500">Collaborating with <span className="text-white">3 team members</span></p>
                      </div>
                      <div className="flex items-center gap-2 text-green-500 text-xs font-black bg-green-500/10 px-3 py-1.5 rounded-full">
                         <TrendingUp size={14} /> SYSTEM ONLINE
                      </div>
                   </div>
                </div>
              </div>

              {/* Decorative Absolute UI Elements */}
              <div className="absolute -top-10 -right-10 w-48 bg-white/5 backdrop-blur-3xl border border-white/10 p-6 rounded-[32px] shadow-2xl hidden lg:block animate-pulse">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400"><Shield size={20}/></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase">Status</p>
                      <p className="text-xs font-black text-white">Encrypted</p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full">
                    <div className="h-full w-full bg-blue-500 rounded-full"></div>
                  </div>
              </div>
            </div>
          </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 bg-black/40 backdrop-blur-3xl pt-20 pb-10 px-6 md:px-12 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl"><Layout size={20} /></div>
              <span className="text-xl font-black tracking-tighter">NoteStack</span>
            </div>
            <p className="text-gray-500 max-w-[250px] font-medium text-sm">Organize your creative chaos with a workspace that feels like magic.</p>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <div>
              <h5 className="text-primary font-black text-xs uppercase tracking-widest mb-6">Product</h5>
              <ul className="space-y-4 text-sm text-gray-500 font-bold">
                <li className="hover:text-white cursor-pointer transition-colors">Features</li>
                <li className="hover:text-white cursor-pointer transition-colors">Security</li>
              </ul>
            </div>
            <div>
              <h5 className="text-primary font-black text-xs uppercase tracking-widest mb-6">Company</h5>
              <ul className="space-y-4 text-sm text-gray-500 font-bold">
                <li className="hover:text-white cursor-pointer transition-colors transition-colors">About</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center pt-20 text-gray-700 text-[10px] font-black uppercase tracking-[0.6em]">
          © 2026 NoteStack Studio • India
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;