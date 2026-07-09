import React from 'react';
import type { Note } from '../types/note';
import { Edit2, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  return (
    <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4 gap-4">
        <h3 className="font-semibold text-slate-800 text-lg leading-tight line-clamp-2">
          {note.title}
        </h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Edit Note"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            title="Delete Note"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <p className="text-slate-600 text-sm mb-6 flex-grow whitespace-pre-wrap line-clamp-5">
        {note.content}
      </p>
      
      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium pt-4 border-t border-slate-50 mt-auto">
        <Calendar size={12} />
        {format(new Date(note.createdAt), 'MMM d, yyyy')}
      </div>
    </div>
  );
};
