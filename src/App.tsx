import { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Header } from './components/Header';
import { NoteCard } from './components/NoteCard';
import { NoteModal } from './components/NoteModal';
import type { Note, NoteInput } from './types/note';
import { getNotes, createNote, updateNote, deleteNote } from './services/api';
import { Loader2 } from 'lucide-react';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | undefined>();

  const fetchNotes = useCallback(async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      toast.error('Failed to load notes');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleOpenAdd = () => {
    setSelectedNote(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNote(undefined);
  };

  const handleSaveNote = async (data: NoteInput) => {
    try {
      if (selectedNote) {
        await updateNote(selectedNote.id, data);
        toast.success('Note updated successfully');
      } else {
        await createNote(data);
        toast.success('Note created successfully');
      }
      fetchNotes();
    } catch (error) {
      toast.error('Failed to save note');
      throw error;
    }
  };

  const handleDeleteNote = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    
    try {
      await deleteNote(id);
      toast.success('Note deleted');
      fetchNotes();
    } catch (error) {
      toast.error('Failed to delete note');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Toaster position="top-right" />
      <Header onAddNote={handleOpenAdd} />
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="text-slate-500 font-medium">Loading notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">No notes yet</h3>
            <p className="text-slate-500 max-w-sm">
              Create your first note to get started. Keep track of your ideas, tasks, and meetings.
            </p>
            <button
              onClick={handleOpenAdd}
              className="mt-6 text-indigo-600 font-medium hover:text-indigo-700 hover:underline"
            >
              + Create a new note
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </main>

      <NoteModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveNote}
        note={selectedNote}
      />
    </div>
  );
}
// j
export default App;
