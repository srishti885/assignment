import { Edit3, Trash2, ShieldCheck, Clock } from 'lucide-react';

const NoteCard = ({ note, index, colors, onEdit, onDelete }) => {
  return (
    <div className="group bg-white p-10 rounded-[48px] border border-gray-50 shadow-sm hover:shadow-2xl hover:shadow-purple-100/40 transition-all duration-500 relative flex flex-col min-h-[360px]">
      
      {/* Action Buttons */}
      <div className="flex justify-between items-start mb-8">
        <div 
          onClick={() => onEdit(note)}
          className={`h-12 w-12 ${colors[index % colors.length]} rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform cursor-pointer hover:shadow-md`}
        >
          <Edit3 size={20} className="text-primary" />
        </div>
        <button 
          onClick={() => onDelete(note._id)}
          className="p-3 text-gray-200 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Content */}
      <h3 className="text-2xl font-black text-[#2D333A] mb-4 leading-tight group-hover:text-primary transition-colors">
        {note.title}
      </h3>
      
      <p className="text-gray-400 leading-relaxed text-sm mb-10 line-clamp-6 font-semibold">
        {note.content}
      </p>
      
      {/* Footer Details */}
      <div className="mt-auto flex items-center justify-between pt-8 border-t border-gray-50">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
          <ShieldCheck size={14} className="text-green-500" />
          Atlas Synced
        </span>
        <span className="text-[10px] font-black text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
          <Clock size={12} />
          {new Date(note.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;