import { useState } from 'react';
import API from '../../api';
import { Phone, Mail, Globe, MapPin, Send, MessageSquare, Sparkles, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const info = [
    { icon: <Phone size={24} />, title: "Call Us", detail: "+91 98765 43210", color: "bg-blue-50 text-blue-600" },
    { icon: <Mail size={24} />, title: "Email", detail: "hello@notestack.com", color: "bg-purple-50 text-purple-600" },
    { icon: <MapPin size={24} />, title: "Location", detail: "Cyber City, Gurgaon, India", color: "bg-rose-50 text-rose-600" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return toast.error("Bhai, saare fields bharo!");
    }

    setLoading(true);
    try {
      // Backend call to save contact message
      await API.post('/contact', formData);
      toast.success("Message sent! Hum jaldi baat karenge. ✨");
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error("Message nahi gaya, server check karo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-20">
      
      {/* HEADER SECTION */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full mb-4">
          <Sparkles size={16} className="text-primary" />
          <span className="text-xs font-black text-primary uppercase tracking-widest">Connect with us</span>
        </div>
        <h2 className="text-5xl font-black text-[#2D333A] tracking-tighter mb-4">Let’s Start a Conversation</h2>
        <p className="text-gray-400 font-medium max-w-2xl mx-auto italic">
          Have a question or just want to say hi? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* INFO CARDS */}
        {info.map((item, i) => (
          <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-50 hover:shadow-2xl hover:shadow-purple-100/50 transition-all duration-500 group">
            <div className={`${item.color} w-16 h-16 rounded-[24px] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform duration-300`}>
              {item.icon}
            </div>
            <h3 className="font-black text-xl text-[#2D333A] mb-2 tracking-tight">{item.title}</h3>
            <p className="text-gray-500 font-medium">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        
        {/* CONTACT FORM (3 Cols) */}
        <div className="lg:col-span-3 bg-white p-10 rounded-[48px] shadow-2xl shadow-gray-200/40 border border-white">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <MessageSquare size={20} />
            </div>
            <h3 className="text-2xl font-black text-[#2D333A]">Send a Message</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-[24px] outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-gray-700"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-[24px] outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-gray-700"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Subject</label>
              <input 
                type="text" 
                placeholder="How can we help?"
                className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-[24px] outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-gray-700"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Message</label>
              <textarea 
                rows="5"
                placeholder="Tell us everything..."
                className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-[24px] outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-gray-700 resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-200 hover:bg-[#7A32E5] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* MAP SECTION (2 Cols) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="h-full min-h-[400px] bg-gray-200 rounded-[48px] overflow-hidden border-8 border-white shadow-2xl relative">
            <iframe 
              title="NoteStack Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14028.566162395568!2d77.087474!3d28.473523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19219356032d%3A0x60039659359e2189!2sCyber%20City%2C%20Gurgaon!5e0!3m2!1sen!2sin!4v1707000000000!5m2!1sen!2sin" 
              className="w-full h-full border-0 grayscale contrast-125"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-[32px] border border-white/50 shadow-lg">
              <h4 className="font-black text-gray-800 flex items-center gap-2">
                <MapPin size={16} className="text-primary" /> Our Headquarter
              </h4>
              <p className="text-xs text-gray-500 font-bold mt-1 uppercase tracking-tight">Cyber City, DLF Phase 2, Gurgaon, HR</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;