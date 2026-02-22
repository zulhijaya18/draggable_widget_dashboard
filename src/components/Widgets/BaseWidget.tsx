import React from 'react';
import { Trash2 } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import Card from '../UI/Card';
import Button from '../UI/Button';

interface BaseWidgetProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const BaseWidget: React.FC<BaseWidgetProps> = ({ id, title, children }) => {
  const { isEditMode, removeWidget } = useDashboard();

  const actions = isEditMode ? (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => removeWidget(id)}
      className="p-1 hover:text-red-600 rounded"
    >
      <Trash2 className="w-4 h-4" />
    </Button>
  ) : null;

  return (
    <div className={`h-full ${isEditMode ? 'drag-handle cursor-grab active:cursor-grabbing' : ''}`}>
      <Card title={title} actions={actions} className="h-full group">
        {children}
      </Card>
    </div>
  );
};

export default BaseWidget;
