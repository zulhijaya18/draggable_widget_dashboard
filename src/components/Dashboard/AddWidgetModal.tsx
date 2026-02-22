import React from 'react';
import { User, FileText, Layout, BarChart, Type } from 'lucide-react';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import { WidgetType, WIDGET_TYPES } from '../../constants/widgetTypes';
import { useDashboard } from '../../context/DashboardContext';

interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WIDGET_TEMPLATES = [
  { type: WIDGET_TYPES.PROFILE, title: 'Profile', icon: User, description: 'User profile and stats' },
  { type: WIDGET_TYPES.NOTES, title: 'Notes', icon: FileText, description: 'Quick sticky notes' },
  { type: WIDGET_TYPES.DRIVE, title: 'Files', icon: Layout, description: 'Recent drive activities' },
  { type: WIDGET_TYPES.CHART, title: 'Analytics', icon: BarChart, description: 'Visual data metrics' },
  { type: WIDGET_TYPES.TEXT, title: 'Notice', icon: Type, description: 'Custom text box' },
];

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({ isOpen, onClose }) => {
  const { addWidget } = useDashboard();

  const handleAdd = (type: WidgetType) => {
    addWidget(type);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Widget">
      <div className="grid gap-4">
        {WIDGET_TEMPLATES.map((item) => (
          <div
            key={item.type}
            className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-blue-50/50 hover:border-blue-100 transition-colors group cursor-pointer"
            onClick={() => handleAdd(item.type)}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                <item.icon className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
              Add
            </Button>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default AddWidgetModal;
