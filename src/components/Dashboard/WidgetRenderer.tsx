import React from 'react';
import { WidgetType, WIDGET_TYPES } from '../../constants/widgetTypes';
import BaseWidget from '../Widgets/BaseWidget';

import ProfileWidget from '../Widgets/ProfileWidget';
import NotesWidget from '../Widgets/NotesWidget';
import DriveWidget from '../Widgets/DriveWidget';
import ChartWidget from '../Widgets/ChartWidget';
import TextWidget from '../Widgets/TextWidget';

interface WidgetRendererProps {
  id: string;
  type: WidgetType;
  title: string;
  dragHandleClass?: string;
}

const WidgetRenderer: React.FC<WidgetRendererProps> = ({ id, type, title, dragHandleClass }) => {
  const renderContent = () => {
    switch (type) {
      case WIDGET_TYPES.PROFILE:
        return <ProfileWidget />;
      case WIDGET_TYPES.NOTES:
        return <NotesWidget />;
      case WIDGET_TYPES.DRIVE:
        return <DriveWidget />;
      case WIDGET_TYPES.CHART:
        return <ChartWidget />;
      case WIDGET_TYPES.TEXT:
        return <TextWidget />;
      default:
        return <div>Unknown Widget Type</div>;
    }
  };

  return (
    <BaseWidget id={id} title={title} dragHandleClass={dragHandleClass}>
      {renderContent()}
    </BaseWidget>
  );
};

export default WidgetRenderer;
