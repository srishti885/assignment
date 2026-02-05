import { Loader2, Plus, Sparkles, Calendar, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateNote = ({ newNote, setNewNote, addNote, isSaving, editId, setEditId }) => {
  return (
    <div className="relative mb-20">
      <div className="absolute -inset-2 bg-gradient-to-r from-primary to-purple-400 rounded-[42px] blur-2xl opacity-10"></div>
      <form 
        onSubmit={addNote} 
        className="relative bg-white p-10 rounded-[40px] shadow-2xl shadow-gray-200/40 border border-white"
      >
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <input 
              type="text" 
              placeholder="Board Title..." 
              className="text-3xl font-black border-none outline-none placeholder:text-gray-200 text-[#2D333A] bg-transparent w-full"
              value={newNote.title}
              onChange={(e) => setNewNote({...newNote, title: e.target.value})}
            />
            {editId && (
              <button 
                type="button" 
                onClick={() => {setEditId(null); setNewNote({title:'', content:''})}}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={24} />
              </button>
            )}
          </div>
          <textarea 
            placeholder="Start typing your ideas here..." 
            className="text-lg border-none outline-none text-gray-500 min-h-[140px] resize-none placeholder:text-gray-200 leading-relaxed font-medium bg-transparent"
            value={newNote.content}
            onChange={(e) => setNewNote({...newNote, content: e.target.value})}
          />
          <div className="flex justify-between items-center pt-8 border-t border-gray-50">
            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={() => toast("AI Magic coming soon!")} 
                className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-primary hover:bg-purple-50 transition-all cursor-pointer"
              >
                <Sparkles size={20} />
              </button>
              <button 
                type="button" 
                onClick={() => toast(`Today is ${new Date().toLocaleDateString()}`)} 
                className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-primary hover:bg-blue-50 transition-all cursor-pointer"
              >
                <Calendar size={20} />
              </button>
            </div>
            <button 
              type="submit" 
              disabled={isSaving}
              className="bg-primary hover:bg-[#7A32E5] text-white px-12 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-2xl shadow-purple-200 flex items-center gap-3 transition-all active:scale-95 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                editId ? <Save size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />
              )}
              {isSaving ? "Syncing" : (editId ? "Update Board" : "Publish Board")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateNote;