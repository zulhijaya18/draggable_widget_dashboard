import React from 'react';
import { File, Image, Music, MoreHorizontal, Download } from 'lucide-react';

const DriveWidget: React.FC = () => {
  const files = [
    { name: 'Roadmap_2024.pdf', type: 'pdf', icon: File, color: 'text-red-500' },
    { name: 'Hero_Banner.png', type: 'img', icon: Image, color: 'text-blue-500' },
    { name: 'Meeting_Audio.mp3', type: 'audio', icon: Music, color: 'text-purple-500' },
  ];

  return (
    <div className="flex flex-col gap-2 h-full">
      {files.map((file, idx) => (
        <div 
          key={idx}
          className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 bg-white rounded-lg shadow-sm ${file.color}`}>
              <file.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{file.name}</p>
              <p className="text-xs text-gray-400">Modified 2d ago</p>
            </div>
          </div>
          <button className="p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <Download className="w-4 h-4" />
          </button>
        </div>
      ))}
      <button className="w-full text-center text-xs text-blue-600 font-semibold py-2 hover:underline">
        View all files
      </button>
    </div>
  );
};

export default DriveWidget;
