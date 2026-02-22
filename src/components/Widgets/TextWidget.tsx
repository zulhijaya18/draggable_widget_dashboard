import React from 'react';
import { Info } from 'lucide-react';

const TextWidget: React.FC = () => {
  return (
    <div className="h-full flex flex-col gap-3">
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3 italic text-amber-800 text-sm leading-relaxed">
        <Info className="w-5 h-5 text-amber-500 shrink-0" />
        "The best way to predict the future is to create it."
      </div>
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">System Status</h4>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-700">All services operational</span>
        </div>
      </div>
    </div>
  );
};

export default TextWidget;
