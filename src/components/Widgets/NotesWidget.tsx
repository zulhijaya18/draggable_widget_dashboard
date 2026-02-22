import React, { useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';

const NotesWidget: React.FC = () => {
  const [notes, setNotes] = useState([
    { id: 1, text: 'Review new dashboard design', done: true },
    { id: 2, text: 'Plan quarterly roadmap', done: false },
    { id: 3, text: 'Call with Sarah @ 3PM', done: false },
  ]);

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex-1 space-y-2">
        {notes.map(note => (
          <div 
            key={note.id} 
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
          >
            <CheckCircle2 className={`w-5 h-5 ${note.done ? 'text-green-500' : 'text-gray-300'}`} />
            <span className={`text-sm ${note.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
              {note.text}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-auto pt-2">
        <button className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm font-medium hover:border-blue-400 hover:text-blue-500 transition-all flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          Add Note
        </button>
      </div>
    </div>
  );
};

export default NotesWidget;
