import React from 'react';
import { User, Mail, Shield, Award } from 'lucide-react';

const ProfileWidget: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-4 py-2">
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
          <User className="w-10 h-10" />
        </div>
        <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white" />
      </div>
      
      <div className="text-center">
        <h3 className="font-bold text-gray-900 text-lg">Alex Johnson</h3>
        <p className="text-sm text-gray-500">Chief Design Officer</p>
      </div>

      <div className="grid grid-cols-2 gap-3 w-full mt-2">
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex flex-col items-center">
          <Award className="w-5 h-5 text-blue-600 mb-1" />
          <span className="text-xs font-semibold text-gray-700">Level 8</span>
        </div>
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex flex-col items-center">
          <Shield className="w-5 h-5 text-indigo-600 mb-1" />
          <span className="text-xs font-semibold text-gray-700">Verified</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileWidget;
