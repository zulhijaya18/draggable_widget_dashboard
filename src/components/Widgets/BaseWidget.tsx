import React from 'react';
import { Trash2, GripVertical } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import Card from '../UI/Card';
import Button from '../UI/Button';

interface BaseWidgetProps {
  id: string;
  title: string;
  children: React.ReactNode;
  dragHandleClass?: string;
}

const BaseWidget: React.FC<BaseWidgetProps> = ({ id, title, children, dragHandleClass }) => {
  const { isEditMode, removeWidget } = useDashboard();

  const actions = isEditMode ? (
    <div className="flex items-center gap-1">
      <div className={`${dragHandleClass} p-1 cursor-grab active:cursor-grabbing hover:bg-gray-200 rounded text-gray-400`}>
        <GripVertical className="w-4 h-4" />
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => removeWidget(id)}
        className="p-1 hover:text-red-600 rounded"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  ) : null;

  return (
    <Card title={title} actions={actions} className="h-full group">
      {children}
    </Card>
  );
};

export default BaseWidget;
