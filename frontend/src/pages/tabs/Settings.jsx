import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api';
import { 
  User, Bell, Shield, CreditCard, ChevronRight, Save, 
  Camera, CheckCircle2, Loader2, Sparkles, Lock, Zap 
} from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user, setUser } = useContext(AuthContext);
  const [activeSection, setActiveSection] = useState('profile');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  const sections = [
    { id: 'profile', icon: <User size={20}/>, label: "Account Profile", desc: "Manage your public identity" },
    { id: 'notif', icon: <Bell size={20}/>, label: "Notifications", desc: "Configure your alert system" },
    { id: 'security', icon: <Shield size={20}/>, label: "Privacy & Security", desc: "Secure your workspace access" },
    { id: 'billing', icon: <CreditCard size={20}/>, label: "Billing", desc: "Subscription and payments" },
  ];

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return toast.error("Please enter a valid name");
    
    setLoading(true);
    try {
      const res = await API.put('/auth/update-profile', { name: formData.name });
      setUser(res.data); 
      toast.success("Profile synchronized successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-10 flex items-center gap-4">
        <div className="bg-[#8B3DFF]/10 p-3 rounded-2xl text-[#8B3DFF]">
          <Zap size={28} className="fill-[#8B3DFF]" />
        </div>
        <div>
          <h2 className="text-4xl font-black text-[#2D333A] tracking-tighter">Settings</h2>
          <p className="text-gray-400 font-medium">Refine your NoteStack experience</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* --- LEFT NAVIGATION --- */}
        <div className="space-y-3">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`w-full flex items-center justify-between p-5 rounded-[28px] transition-all duration-300 group ${
                activeSection === s.id 
                ? 'bg-white shadow-xl shadow-purple-100 border-white scale-[1.02]' 
                : 'bg-transparent border border-transparent hover:bg-white/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl transition-all ${
                  activeSection === s.id ? 'bg-[#8B3DFF] text-white shadow-lg shadow-purple-200' : 'bg-white text-gray-400 shadow-sm'
                }`}>
                  {s.icon}
                </div>
                <div className="text-left">
                  <h4 className={`font-bold text-sm ${activeSection === s.id ? 'text-gray-800' : 'text-gray-500'}`}>{s.label}</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{s.id}</p>
                </div>
              </div>
              <ChevronRight size={16} className={`transition-transform ${activeSection === s.id ? 'text-[#8B3DFF] translate-x-1' : 'text-gray-300'}`} />
            </button>
          ))}
        </div>

        {/* --- RIGHT CONTENT AREA --- */}
        <div className="lg:col-span-2 bg-white rounded-[40px] shadow-2xl shadow-gray-200/50 border border-white p-10 min-h-[520px] relative overflow-hidden">
          
          {/* PROFILE SECTION */}
          {activeSection === 'profile' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black text-[#2D333A] flex items-center gap-2">
                  Account Details <Sparkles size={18} className="text-yellow-400" />
                </h3>
              </div>
              
              <div className="flex items-center gap-8 mb-12">
                <div className="relative group">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#8B3DFF] to-[#BD93FF] rounded-[32px] flex items-center justify-center text-3xl font-black text-white shadow-xl transform group-hover:rotate-6 transition-transform">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white p-2.5 rounded-2xl shadow-lg border border-gray-50 text-[#8B3DFF] cursor-pointer hover:scale-110 transition">
                    <Camera size={16} />
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-xl tracking-tight">{user?.name}</h4>
                  <p className="text-sm text-gray-400 font-medium bg-gray-50 px-3 py-1 rounded-full mt-1 border border-gray-100">{user?.email}</p>
                </div>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Display Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-[20px] outline-none focus:ring-4 ring-purple-50 focus:bg-white transition-all font-bold text-gray-700"
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Identity (Read-only)</label>
                    <div className="w-full px-6 py-4 bg-gray-100/50 border border-gray-100 rounded-[20px] font-bold text-gray-400 flex items-center gap-2">
                      <Lock size={14} /> {formData.email}
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-50">
                  <button 
                    disabled={loading}
                    type="submit" 
                    className="flex items-center gap-3 bg-[#8B3DFF] text-white px-10 py-4 rounded-[20px] font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-200 hover:bg-[#7A32E5] active:scale-95 transition-all disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                    {loading ? "Processing..." : "Commit Changes"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* SECURITY SECTION */}
          {activeSection === 'security' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
               <h3 className="text-2xl font-black mb-8 text-[#2D333A]">Access Control</h3>
               <div className="space-y-6">
                  <div className="p-8 bg-[#2D333A] rounded-[32px] text-white flex justify-between items-center relative overflow-hidden group">
                    <Shield size={80} className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform" />
                    <div className="relative z-10">
                      <h4 className="font-bold text-lg mb-1">Two-Factor Auth</h4>
                      <p className="text-xs text-gray-400 font-medium">Add 2FA to protect your boards.</p>
                    </div>
                    <button className="relative z-10 bg-[#8B3DFF] text-white px-6 py-2.5 rounded-xl text-xs font-black shadow-lg hover:bg-white hover:text-[#8B3DFF] transition-all">Setup</button>
                  </div>

                  <div className="space-y-4 pt-4">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Update Password</label>
                     <input type="password" placeholder="Existing Password" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-[20px] outline-none focus:ring-4 ring-purple-50 transition-all font-medium" />
                     <input type="password" placeholder="New Secure Password" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-[20px] outline-none focus:ring-4 ring-purple-50 transition-all font-medium" />
                     <button className="w-full py-4 bg-gray-50 border-2 border-dashed border-gray-200 text-gray-400 rounded-[20px] font-black text-xs uppercase tracking-widest hover:border-[#8B3DFF] hover:text-[#8B3DFF] transition-all">Update Credentials</button>
                  </div>
               </div>
            </div>
          )}

          {/* BILLING SECTION */}
          {activeSection === 'billing' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 h-[400px] flex flex-col items-center justify-center text-center">
               <div className="w-24 h-24 bg-green-50 text-green-500 rounded-[35px] flex items-center justify-center mb-6 shadow-sm border border-green-100">
                  <CheckCircle2 size={48} />
               </div>
               <h3 className="text-3xl font-black mb-2 text-[#2D333A]">Subscription Active</h3>
               <p className="text-gray-400 font-medium max-w-xs mb-10 leading-relaxed">Your Premium Plan is currently active. Enjoy unlimited cloud boards and AI features.</p>
               <button className="px-12 py-4 bg-[#2D333A] text-white rounded-[20px] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl">Manage Invoices</button>
            </div>
          )}

          {/* NOTIFICATIONS SECTION */}
          {activeSection === 'notif' && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col items-center justify-center h-[400px] text-center">
              <div className="p-8 bg-purple-50 rounded-[35px] border border-purple-100 mb-6">
                <Bell size={48} className="text-[#8B3DFF]" />
              </div>
              <h3 className="text-xl font-black text-gray-800">System Alerts</h3>
              <p className="text-gray-400 mt-2 font-medium">Notification engine is being optimized.<br/>Coming soon to your workspace.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;