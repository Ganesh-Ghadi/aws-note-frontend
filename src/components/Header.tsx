import React from 'react';
import { PlusCircle, BookOpen } from 'lucide-react';

interface HeaderProps {
  onAddNote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddNote }) => {
  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-800">
          <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-indigo-200 shadow-lg">
            <BookOpen size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Notes<span className="text-indigo-600">.</span></h1>
        </div>
        <button
          onClick={onAddNote}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          <PlusCircle size={16} />
          New Note updated
        </button>
      </div>
    </header>
  );
};
