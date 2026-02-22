import React from 'react';
import { Responsive, WidthProvider, Layout } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboard } from '../../context/DashboardContext';
import { BREAKPOINTS, COLS, ROW_HEIGHT, MARGIN } from '../../constants/widgetTypes';
import WidgetRenderer from './WidgetRenderer';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardGrid: React.FC = () => {
  const { widgets, layouts, isEditMode, updateLayout } = useDashboard();

  const onLayoutChange = (currentLayout: Layout, allLayouts: any) => {
    updateLayout(currentLayout as any, allLayouts);
  };

  return (
    <div className={`p-6 transition-colors duration-300 ${isEditMode ? 'bg-gray-100/50' : 'bg-transparent'}`}>
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={ROW_HEIGHT}
        margin={MARGIN}
        draggableHandle=".drag-handle"
        isDraggable={isEditMode}
        isResizable={isEditMode}
        onLayoutChange={onLayoutChange}
      >
        {widgets.map((widget) => (
          <div key={widget.id}>
            <WidgetRenderer 
              id={widget.id} 
              type={widget.type} 
              title={widget.title} 
              dragHandleClass="drag-handle"
            />
          </div>
        ))}
      </ResponsiveGridLayout>
    </div>
  );
};

export default DashboardGrid;
