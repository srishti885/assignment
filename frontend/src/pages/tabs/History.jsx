import { useState, useEffect } from 'react';
import API from '../../api';
import { 
  History as HistoryIcon, Search, Trash2, Clock, 
  FileText, Settings, RefreshCw, Calendar, 
  Filter, ChevronRight, Loader2, ArrowLeft 
} from 'lucide-react';
import { format } from 'date-fns'; // date formatting ke liye handy hai
import toast from 'react-hot-toast';

const History = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, [filter]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      // Backend call to fetch activity logs
      const res = await API.get(`/history?filter=${filter}`);
      setActivities(res.data);
    } catch (err) {
      toast.error("Could not load history");
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Poori history uda de?")) return;
    try {
      await API.delete('/history');
      setActivities([]);
      toast.success("History cleared!");
    } catch (err) {
      toast.error("Action failed");
    }
  };

  // Icon selector based on activity type
  const getIcon = (type) => {
    switch(type) {
      case 'note': return <FileText size={18} className="text-blue-500" />;
      case 'settings': return <Settings size={18} className="text-purple-500" />;
      case 'delete': return <Trash2 size={18} className="text-red-500" />;
      default: return <RefreshCw size={18} className="text-gray-500" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-black text-[#2D333A] tracking-tighter flex items-center gap-3">
            <HistoryIcon size={36} className="text-primary" /> Activity Log
          </h2>
          <p className="text-gray-400 font-medium mt-1">Track your journey on NoteStack</p>
        </div>
        
        <button 
          onClick={clearHistory}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors bg-red-50 px-4 py-2 rounded-xl"
        >
          <Trash2 size={14} /> Clear All
        </button>
      </div>

      {/* --- FILTERS & SEARCH --- */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search activities..."
            className="w-full pl-14 pr-6 py-4 bg-white border border-gray-100 rounded-[24px] shadow-sm outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-gray-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex bg-white p-1.5 rounded-[24px] shadow-sm border border-gray-100">
          {['all', 'notes', 'account'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-6 py-2.5 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === t ? 'bg-[#2D333A] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* --- LOG LIST --- */}
      <div className="space-y-4">
        {loading ? (
          // Skeleton Loader
          [1,2,3,4].map(i => (
            <div key={i} className="h-24 bg-gray-100/50 rounded-[32px] animate-pulse border border-gray-50" />
          ))
        ) : activities.length > 0 ? (
          activities
            .filter(a => a.action.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((activity, idx) => (
            <div 
              key={activity._id || idx} 
              className="group bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm hover:shadow-xl hover:shadow-purple-100/30 transition-all duration-500 flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white transition-all duration-500 shadow-inner">
                  {getIcon(activity.type)}
                </div>
                <div>
                  <h4 className="font-bold text-[#2D333A] text-lg tracking-tight group-hover:text-primary transition-colors">
                    {activity.action}
                  </h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <Clock size={12} /> {format(new Date(activity.createdAt), 'hh:mm a')}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                      <Calendar size={12} /> {format(new Date(activity.createdAt), 'dd MMM')}
                    </span>
                  </div>
                </div>
              </div>
              <button className="p-3 bg-gray-50 rounded-xl text-gray-300 group-hover:bg-primary group-hover:text-white transition-all">
                <ChevronRight size={18} />
              </button>
            </div>
          ))
        ) : (
          // Empty State
          <div className="bg-white py-20 rounded-[48px] border-2 border-dashed border-gray-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Clock size={32} className="text-gray-200" />
            </div>
            <h3 className="text-xl font-black text-gray-800">No History Yet</h3>
            <p className="text-gray-400 text-sm mt-2 max-w-xs">Start using NoteStack to see your activities appear here.</p>
          </div>
        )}
      </div>

      {/* --- FOOTER INFO --- */}
      {!loading && activities.length > 0 && (
        <p className="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mt-12">
          End of activity stream
        </p>
      )}
    </div>
  );
};

export default History;