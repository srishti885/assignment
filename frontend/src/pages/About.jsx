import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Target, Zap, Shield, Users, ArrowRight, Heart, Sparkles, Code, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#0A0C10] text-white font-sans selection:bg-primary/30 overflow-x-hidden">
      
      {/* --- BACKGROUND GLOWS --- */}
      <div className="fixed top-[-5%] right-[-5%] w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] -z-10"></div>

      {/* --- GLASS NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 px-10 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform">
            <Layout size={24} className="text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">NoteStack</span>
        </Link>
        <div className="flex items-center gap-8">
          <Link to="/" className="text-sm font-bold text-gray-400 hover:text-white transition">Home</Link>
          <Link to="/login" className="text-sm font-bold text-gray-400 hover:text-white transition">Login</Link>
          <Link to="/signup" className="bg-primary px-6 py-2.5 rounded-2xl font-black text-sm hover:shadow-purple-500/40 transition-all active:scale-95">Join Now</Link>
        </div>
      </nav>

      <main className="pt-44 pb-20 px-6 max-w-7xl mx-auto">
        
        {/* --- HERO: OUR MISSION --- */}
        <section className="text-center mb-32 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mb-8">
            <Sparkles className="text-primary" size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Our Mission</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8">
            Making thoughts <br /> <span className="text-primary italic">Limitless.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-400 font-medium leading-relaxed">
            NoteStack is not just a note-taking app. It's a digital sanctuary for your ideas. We built this because we were tired of cluttered, slow, and ugly interfaces.
          </p>
        </section>

        {/* --- THE THREE PILLARS --- */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
          {[
            { 
              icon: <Zap size={32} className="text-yellow-400" />, 
              title: "Unmatched Speed", 
              desc: "Built on a lightning-fast architecture. Your notes sync before you even finish your sentence." 
            },
            { 
              icon: <Shield size={32} className="text-blue-400" />, 
              title: "Privacy First", 
              desc: "We don't track you. Your data is encrypted and lives only where you want it to." 
            },
            { 
              icon: <Code size={32} className="text-purple-400" />, 
              title: "Modern Tech", 
              desc: "Using the latest in Glassmorphism and React to give you a workspace that feels like the future." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-white/[0.02] backdrop-blur-3xl p-12 rounded-[50px] border border-white/5 hover:border-primary/30 transition-all duration-500 group">
              <div className="mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* --- TEAM / TECH SECTION --- */}
        <section className="relative rounded-[60px] overflow-hidden border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent p-12 md:p-24">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Globe size={200} className="animate-spin-slow" />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Crafted for the Next <span className="text-primary italic">Generation.</span></h2>
            <p className="text-gray-400 text-lg mb-12 font-medium">
              Humne NoteStack ko sirf ek tool nahi, ek emotion ki tarah design kiya hai. Every pixel, every animation, aur every icon is hand-picked to inspire your next big move.
            </p>
            
            <div className="flex flex-wrap gap-10">
               <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">10k+</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Users</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">99.9%</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Uptime</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">100%</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Secure</span>
               </div>
            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="py-20 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-3 mb-8 opacity-50">
           <Heart className="text-primary fill-primary" size={16} />
           <span className="text-xs font-black uppercase tracking-[0.5em] text-gray-400">NoteStack 2026</span>
        </div>
        <Link to="/signup" className="text-gray-600 hover:text-white transition-colors font-bold text-sm">
          Join the movement <ArrowRight size={14} className="inline ml-1"/>
        </Link>
      </footer>
    </div>
  );
};

export default About;