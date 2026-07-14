import React from 'react';
import type { Note } from '../types/note';
import { Pencil, Trash2, Calendar, Clock, Paperclip } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start mb-3 gap-4">
        <h3 className="text-lg font-semibold text-slate-800 line-clamp-2 leading-snug">
          {note.title}
        </h3>
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 bg-white/80 backdrop-blur-sm rounded-lg p-1">
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
            title="Edit note"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
            title="Delete note"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <p className="text-slate-600 text-sm whitespace-pre-wrap flex-1 mb-4 line-clamp-4 leading-relaxed">
        {note.content}
      </p>

      {note.attachmentUrl && (
        <a 
          href={note.attachmentUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-auto mb-4 inline-flex items-center gap-2 px-3 py-2 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-600 text-xs font-medium rounded-lg border border-indigo-100/50 transition-colors w-fit group/link"
        >
          <Paperclip className="w-3.5 h-3.5 group-hover/link:rotate-12 transition-transform" />
          View Attachment
        </a>
      )}
      
      <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100 mt-auto">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-slate-300" />
          <span>{formatDate(note.createdAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-slate-300" />
          <span>{formatTime(note.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
};
