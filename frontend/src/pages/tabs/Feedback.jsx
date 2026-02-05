import { useState } from 'react';
import API from '../../api';
import { 
  Send, Star, Sparkles, MessageSquare, Loader2, 
  Heart, Zap, Smile, ShieldCheck, ThumbsUp, PartyPopper 
} from 'lucide-react';
import toast from 'react-hot-toast';

const Feedback = () => {
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);

  const getRatingIcon = () => {
    if (rating === 5) return <PartyPopper size={18} className="text-yellow-500 animate-bounce" />;
    if (rating >= 3) return <ThumbsUp size={18} className="text-blue-500 animate-pulse" />;
    return <Sparkles size={18} className="text-purple-500" />;
  };

  const sendFeedback = async (e) => {
    e.preventDefault();
    if (!text.trim() || rating === 0) {
      return toast.error("Rating and message are required");
    }

    setLoading(true);
    try {
      // Backend call
      await API.post('/feedback', { content: text, rating });
      
      toast.success("Feedback synced successfully");
      setText('');
      setRating(0);
    } catch (err) {
      toast.error("Failed to sync feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-20 px-4">
      
      {/* --- TOP BANNER --- */}
      <div className="bg-[#8B3DFF] p-12 rounded-[48px] text-white mb-12 shadow-2xl shadow-purple-100 relative overflow-hidden group">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-2xl mb-6 backdrop-blur-xl border border-white/10">
            <Zap size={16} className="text-yellow-300 fill-yellow-300" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Product Evolution</span>
          </div>
          <h2 className="text-5xl font-black mb-4 tracking-tighter">Your voice, our code.</h2>
          <p className="text-purple-100 font-medium text-lg max-w-md leading-relaxed">
            NoteStack grows with your input. Share your thoughts to shape the next update.
          </p>
        </div>
        
        {/* Abstract Background Icons */}
        <Star className="absolute -right-16 -top-16 opacity-10 group-hover:rotate-12 transition-transform duration-1000" size={320} />
        <MessageSquare className="absolute right-32 bottom-[-20px] opacity-10 rotate-12" size={120} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        
        {/* --- FORM SECTION --- */}
        <form onSubmit={sendFeedback} className="lg:col-span-3 bg-white p-10 rounded-[44px] shadow-2xl shadow-gray-200/40 border border-white">
          
          {/* STAR RATING SYSTEM */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Experience Level</label>
               {rating > 0 && <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                  {getRatingIcon()}
                  <span className="text-[10px] font-black text-gray-700 uppercase">{rating} Stars</span>
               </div>}
            </div>
            
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className="transition-all transform active:scale-90 hover:scale-110"
                >
                  <Star 
                    size={42} 
                    className={`${
                      star <= (hover || rating) 
                      ? 'fill-[#8B3DFF] text-[#8B3DFF]' 
                      : 'text-gray-100 fill-gray-100'
                    } transition-all duration-300`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* MESSAGE INPUT */}
          <div className="space-y-4 mb-10">
            <div className="flex items-center justify-between ml-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Constructive Feedback</label>
            </div>
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full p-8 bg-gray-50/50 border-2 border-transparent focus:border-purple-50 focus:bg-white rounded-[32px] outline-none transition-all min-h-[220px] font-bold text-gray-700 placeholder:text-gray-300 leading-relaxed"
              placeholder="What features are missing? How can we improve your workflow?"
            />
          </div>

          <button 
            disabled={loading}
            className="flex items-center justify-center gap-4 w-full bg-[#8B3DFF] text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] hover:bg-[#7A32E5] transition-all transform active:scale-[0.98] shadow-2xl shadow-purple-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
            {loading ? "Transmitting..." : "Submit to NoteStack"}
          </button>
        </form>

        {/* --- SIDEBAR INFO --- */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Roadmap Card */}
          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
            <h4 className="font-black text-gray-800 mb-6 flex items-center gap-3 relative">
              <Zap size={20} className="text-[#8B3DFF] fill-[#8B3DFF]" />
              Recent Priorities
            </h4>
            <div className="space-y-3 relative">
              {['End-to-End Encryption', 'Real-time Sync', 'Mobile Optimization', 'Advanced Search'].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50 hover:border-purple-200 transition-all group/item">
                  <Heart size={12} className="text-gray-300 group-hover/item:text-red-400 group-hover/item:fill-red-400 transition-all" />
                  <span className="text-xs font-black text-gray-500 uppercase tracking-tight">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Badge */}
          <div className="bg-[#2D333A] p-8 rounded-[40px] text-white flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                <ShieldCheck className="text-purple-400" size={32} />
             </div>
             <h4 className="font-black text-lg mb-2">Secure & Anonymous</h4>
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-loose">
               Your identity is protected.<br/>We use feedback for product iteration only.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Feedback;