import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Home, Layout, MessageSquare, History, Settings, Phone, LogOut, Search, Bell, Zap, Star, Clock, ArrowUpRight } from 'lucide-react';

// Tab Components
import Workspace from './tabs/workspace/Workspace';
import Feedback from './tabs/Feedback';
import Contact from './tabs/Contact';
import SettingsTab from './tabs/Settings';

const Dashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('home');
  const [greeting, setGreeting] = useState('Welcome');

  // Dynamic Greeting based on time
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-[#f0f2f5] to-[#e6e9ef] p-5 font-sans overflow-hidden">
      
      {/* --- FLOATING GLASS SIDEBAR --- */}
      <aside className="w-72 bg-white/70 backdrop-blur-xl border border-white/40 rounded-[40px] flex flex-col p-8 shadow-2xl shadow-gray-200/50 h-full shrink-0 animate-in slide-in-from-left duration-700">
        <div className="flex items-center gap-4 mb-12 px-2">
          <div className="bg-[#8B3DFF] p-3 rounded-2xl shadow-lg shadow-purple-200 group-hover:rotate-12 transition-transform">
            <Layout className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black text-[#2D333A] tracking-tighter">NoteStack</span>
        </div>

        <nav className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
          {[
            { id: 'home', icon: <Home size={20}/>, label: 'Home' },
            { id: 'workspace', icon: <Layout size={20}/>, label: 'Workspace' },
            { id: 'history', icon: <History size={20}/>, label: 'History' },
            { id: 'feedback', icon: <MessageSquare size={20}/>, label: 'Feedback' },
            { id: 'contact', icon: <Phone size={20}/>, label: 'Contact' },
            { id: 'settings', icon: <Settings size={20}/>, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 font-bold group ${
                activeTab === item.id 
                ? 'bg-[#8B3DFF] text-white shadow-xl shadow-purple-200 scale-105' 
                : 'text-gray-500 hover:bg-white hover:shadow-md'
              }`}
            >
              <span className={activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-[#8B3DFF]'}>
                {item.icon}
              </span> 
              {item.label}
            </button>
          ))}
        </nav>

        <button onClick={logout} className="mt-6 flex items-center gap-4 px-5 py-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all hover:scale-105">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-full ml-8 overflow-hidden">
        
        {/* Glass Header */}
        <header className="h-20 bg-white/50 backdrop-blur-md border border-white/40 rounded-[30px] flex items-center justify-between px-10 shrink-0 shadow-sm mb-6 animate-in fade-in slide-in-from-top duration-700">
          <div className="flex items-center bg-white/80 rounded-2xl px-5 py-2.5 w-96 border border-gray-100 shadow-inner group focus-within:ring-2 ring-purple-100 transition-all">
            <Search className="text-gray-400 group-focus-within:text-[#8B3DFF]" size={18} />
            <input type="text" placeholder="Search notes, tags..." className="bg-transparent border-none outline-none ml-3 text-sm w-full font-medium" />
          </div>
          
          <div className="flex items-center gap-5">
             <div className="relative p-2 text-gray-400 hover:text-[#8B3DFF] cursor-pointer transition active:scale-90">
                <Bell size={22} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-ping"></span>
             </div>
             <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
                <div className="text-right hidden sm:block">
                   <p className="text-sm font-black text-gray-800">{user?.name || 'User'}</p>
                   <p className="text-[10px] text-[#8B3DFF] font-black uppercase tracking-widest">Premium Plan</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-tr from-[#8B3DFF] to-[#BD93FF] text-white rounded-2xl flex items-center justify-center font-black shadow-lg transform hover:rotate-6 transition cursor-pointer">
                   {user?.name?.charAt(0) || 'U'}
                </div>
             </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto pr-4 animate-in fade-in zoom-in-95 duration-500">
           <div className="max-w-6xl mx-auto pb-10">
              {activeTab === 'home' && (
                <div className="space-y-8">
                  {/* Hero Banner Enhanced */}
                  <div className="bg-[#8B3DFF] p-12 rounded-[50px] text-white shadow-2xl shadow-purple-200 relative overflow-hidden group">
                    <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4 bg-white/10 w-fit px-4 py-1 rounded-full backdrop-blur-md border border-white/20">
                        <Zap size={14} className="text-yellow-300 fill-yellow-300" />
                        <span className="text-[10px] font-black uppercase tracking-wider">NoteStack Intelligence Active</span>
                      </div>
                      <h1 className="text-5xl font-black mb-4 tracking-tight leading-tight">
                        {greeting}, <span className="text-yellow-200">{user?.name?.split(' ')[0] || 'Creator'}!</span> ✨
                      </h1>
                      <p className="text-white/80 text-xl font-medium max-w-lg leading-relaxed">
                        You've captured <span className="text-white font-black">12 ideas</span> this week. Let's turn them into reality.
                      </p>
                      <div className="flex gap-4 mt-8">
                        <button onClick={() => setActiveTab('workspace')} className="bg-white text-[#8B3DFF] px-8 py-3.5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:bg-gray-50 transition-all active:scale-95">
                          Open Workspace
                        </button>
                        <button className="bg-purple-600/50 border border-white/20 px-8 py-3.5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-purple-600 transition-all">
                          View Insights
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Stats & Activity Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     {/* Stat 1: Recent Notes */}
                     <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm p-8 rounded-[40px] shadow-lg border border-white">
                        <div className="flex justify-between items-center mb-8">
                          <h3 className="text-xl font-black flex items-center gap-3">
                            <Clock className="text-[#8B3DFF]" size={20} /> Recent Activity
                          </h3>
                          <button className="text-[#8B3DFF] text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="space-y-4">
                           {[
                             { title: 'Project X Brainstorm', time: '2h ago', tag: 'Design' },
                             { title: 'Meeting Notes with Client', time: '5h ago', tag: 'Work' },
                             { title: 'Grocery List', time: 'Yesterday', tag: 'Personal' },
                           ].map((item, i) => (
                             <div key={i} className="flex items-center justify-between p-5 bg-white rounded-3xl border border-gray-50 hover:border-purple-200 hover:shadow-md transition-all cursor-pointer group">
                               <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-[#8B3DFF] font-bold group-hover:bg-[#8B3DFF] group-hover:text-white transition-colors">
                                    <Star size={16} />
                                  </div>
                                  <div>
                                    <p className="font-bold text-gray-800">{item.title}</p>
                                    <p className="text-xs text-gray-400 font-medium">{item.time}</p>
                                  </div>
                               </div>
                               <div className="flex items-center gap-3">
                                 <span className="text-[10px] font-black uppercase bg-gray-100 px-3 py-1 rounded-full text-gray-500">{item.tag}</span>
                                 <ArrowUpRight size={18} className="text-gray-300 group-hover:text-[#8B3DFF] transition-colors" />
                               </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     {/* Right Sidebar: Quick Stats */}
                     <div className="space-y-8">
                        <div className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-[40px] shadow-lg border border-white relative overflow-hidden">
                           <div className="absolute top-0 right-0 p-4 opacity-10"><Zap size={80} /></div>
                           <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-2">Efficiency</p>
                           <h4 className="text-4xl font-black text-[#2D333A]">84%</h4>
                           <p className="text-xs text-green-500 font-bold mt-2">+12% from last month</p>
                           <div className="mt-6 h-2 w-full bg-purple-100 rounded-full overflow-hidden">
                              <div className="h-full w-[84%] bg-[#8B3DFF] rounded-full"></div>
                           </div>
                        </div>

                        <div className="bg-[#2D333A] p-8 rounded-[40px] shadow-xl text-white">
                           <h4 className="font-bold mb-4">NoteStack Tips 💡</h4>
                           <p className="text-sm text-gray-400 leading-relaxed mb-6">Use <span className="text-purple-400 font-mono">/commands</span> to quickly format your workspace boards.</p>
                           <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold transition-colors">
                              Learn More
                           </button>
                        </div>
                     </div>
                  </div>
                </div>
              )}
              {activeTab === 'workspace' && <Workspace />}
              {activeTab === 'feedback' && <Feedback />}
              {activeTab === 'contact' && <Contact />}
              {activeTab === 'settings' && <SettingsTab />}
           </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;