import React from 'react';
import { Plus, Settings2, Check, LayoutDashboard } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import Button from '../UI/Button';

interface DashboardHeaderProps {
  onAddWidget: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onAddWidget }) => {
  const { isEditMode, toggleEditMode } = useDashboard();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* <div className="p-2 bg-blue-600 rounded-lg">
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div> */}
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {isEditMode ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={onAddWidget}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Widget
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={toggleEditMode}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <Check className="w-4 h-4" />
              Done
            </Button>
          </>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={toggleEditMode}
            className="flex items-center gap-2"
          >
            <Settings2 className="w-4 h-4" />
            Customize
          </Button>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
