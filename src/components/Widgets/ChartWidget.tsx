import React from 'react';

const ChartWidget: React.FC = () => {
  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex items-end gap-2 h-32 px-2">
        {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
          <div 
            key={i} 
            className="flex-1 bg-blue-500/20 rounded-t-md relative group cursor-pointer hover:bg-blue-500/40 transition-all"
            style={{ height: `${h}%` }}
          >
            <div className="absolute inset-x-0 bottom-0 bg-blue-600 rounded-t-md transition-all duration-500 group-hover:h-full" style={{ height: '30%' }} />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              {h}k visitors
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-gray-400 font-medium px-1">
        <span>MON</span>
        <span>TUE</span>
        <span>WED</span>
        <span>THU</span>
        <span>FRI</span>
        <span>SAT</span>
        <span>SUN</span>
      </div>
      <div className="bg-blue-50 p-3 rounded-xl">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold text-blue-900">Weekly Growth</span>
          <span className="text-xs font-bold text-green-600">+12%</span>
        </div>
        <div className="w-full bg-blue-200 h-1.5 rounded-full overflow-hidden">
          <div className="bg-blue-600 h-full w-[75%]" />
        </div>
      </div>
    </div>
  );
};

export default ChartWidget;
