import { useState, useContext } from 'react';
import API from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { UserPlus, Mail, Lock, User, Sparkles } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/signup', formData);
      login(res.data.user, res.data.token);
      toast.success('Welcome to the workspace! ✨');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFC] px-4 font-sans text-[#2D333A] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl animate-pulse"></div>
      <div className="fixed bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full -ml-36 -mb-36 blur-3xl"></div>

      <div className="max-w-md w-full bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-12 border border-gray-50 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="bg-primary w-16 h-16 rounded-[22px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-purple-200">
            <UserPlus className="text-white" size={28} />
          </div>
          <h2 className="text-4xl font-black tracking-tight">Join NoteStack</h2>
          <p className="text-gray-400 mt-3 font-medium italic">Start your creative journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                type="text" placeholder="Jane Doe" required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all font-medium text-sm"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                type="email" placeholder="name@company.com" required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all font-medium text-sm"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                type="password" placeholder="Min. 8 characters" required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all font-medium text-sm"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-[#7A32E5] text-white font-black py-4 rounded-2xl shadow-lg shadow-purple-100 transform transition active:scale-[0.98] mt-4 flex items-center justify-center gap-2 tracking-wide">
            Create Account <Sparkles size={18} />
          </button>
        </form>

        <p className="mt-10 text-center text-gray-500 font-medium text-sm">
          Already using NoteStack? <Link to="/login" className="text-primary font-black hover:underline ml-1">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;