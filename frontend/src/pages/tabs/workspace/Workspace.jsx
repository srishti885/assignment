import { useState, useEffect } from 'react';
import API from '../../../api';
import { 
  Grid, Search, Layout as BoardIcon, AlertCircle
} from 'lucide-react';
import CreateNote from './CreateNote';
import NoteCard from './NoteCard';
import toast from 'react-hot-toast';

const Workspace = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [editId, setEditId] = useState(null);

  const colors = ['bg-purple-50', 'bg-blue-50', 'bg-orange-50', 'bg-green-50', 'bg-pink-50'];

  // FIX: Removed extra /api/v1 because your axios config already has it
  const fetchNotes = async () => {
    try {
      const res = await API.get('/notes');
      setNotes(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      toast.error("Database connection error", { icon: <AlertCircle size={16} /> });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const addNote = async (e) => {
    e.preventDefault();
    if (!newNote.title.trim() || !newNote.content.trim()) {
      return toast.error("Title and Content are required", { icon: <AlertCircle size={16} /> });
    }
    setIsSaving(true);
    const loadingToast = toast.loading(editId ? "Updating Board..." : "Syncing with Atlas...");
    try {
      if (editId) {
        const res = await API.put(`/notes/${editId}`, newNote);
        setNotes(notes.map(n => n._id === editId ? res.data : n));
        setEditId(null);
        toast.success("Board Updated", { id: loadingToast });
      } else {
        const res = await API.post('/notes', newNote);
        setNotes([res.data, ...notes]);
        toast.success("Board Created", { id: loadingToast });
      }
      setNewNote({ title: '', content: '' });
    } catch (err) {
      toast.error("Atlas sync failed", { id: loadingToast });
    } finally {
      setIsSaving(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      setNotes(notes.filter(n => n._id !== id));
      toast.success("Board removed");
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleEdit = (note) => {
    setEditId(note._id);
    setNewNote({ title: note.title, content: note.content });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2 text-[#2D333A]">
            <BoardIcon className="text-primary" size={32} strokeWidth={2.5} />
            <h2 className="text-4xl font-black tracking-tighter">My Workspace</h2>
          </div>
          <p className="text-gray-400 font-medium ml-1 flex items-center gap-2">
            <Grid size={14} /> Managing <span className="text-primary font-black">{notes.length} Cloud Boards</span>
          </p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search boards..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-[24px] outline-none focus:ring-4 ring-purple-50 transition-all font-bold text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <CreateNote 
        newNote={newNote} 
        setNewNote={setNewNote} 
        addNote={addNote} 
        isSaving={isSaving} 
        editId={editId} 
        setEditId={setEditId} 
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-[48px]"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNotes.length > 0 ? filteredNotes.map((note, index) => (
            <NoteCard 
              key={note._id}
              note={note}
              index={index}
              colors={colors}
              onEdit={handleEdit}
              onDelete={deleteNote}
            />
          )) : (
            <div className="col-span-full py-20 text-center bg-gray-50/50 rounded-[40px] border-2 border-dashed border-gray-200">
               <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-300">
                  <BoardIcon size={32} />
               </div>
               <p className="font-bold text-gray-400 uppercase tracking-widest text-xs text-center">No boards found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Workspace;