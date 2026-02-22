import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Layout } from 'react-grid-layout';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { WidgetType, WIDGET_TYPES, WIDGET_DEFAULTS } from '../constants/widgetTypes';

export interface WidgetInstance {
  id: string;
  type: WidgetType;
  title: string;
}

interface DashboardContextType {
  layouts: any;
  widgets: WidgetInstance[];
  isEditMode: boolean;
  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
  toggleEditMode: () => void;
  updateLayout: (currentLayout: any[], allLayouts: any) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

const STORAGE_KEY_LAYOUTS = 'dashboard_layouts';
const STORAGE_KEY_WIDGETS = 'dashboard_widgets';

const DEFAULT_WIDGETS: WidgetInstance[] = [
  { id: '1', type: WIDGET_TYPES.PROFILE, title: 'Profile' },
  { id: '2', type: WIDGET_TYPES.NOTES, title: 'Notes' },
];

const DEFAULT_LAYOUTS: any = {
  lg: [
    { i: '1', x: 0, y: 0, w: 4, h: 8 },
    { i: '2', x: 4, y: 0, w: 4, h: 8 },
  ],
};

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [layouts, setLayouts] = useState<any>(
    loadFromStorage(STORAGE_KEY_LAYOUTS) || DEFAULT_LAYOUTS
  );
  const [widgets, setWidgets] = useState<WidgetInstance[]>(
    loadFromStorage(STORAGE_KEY_WIDGETS) || DEFAULT_WIDGETS
  );
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_LAYOUTS, layouts);
  }, [layouts]);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_WIDGETS, widgets);
  }, [widgets]);

  const addWidget = useCallback((type: WidgetType) => {
    const id = Date.now().toString();
    const newWidget: WidgetInstance = {
      id,
      type,
      title: type.charAt(0).toUpperCase() + type.slice(1),
    };
    setWidgets((prev) => [...prev, newWidget]);
    
    // Add default layout for the new widget
    const defaults = WIDGET_DEFAULTS[type];
    setLayouts((prev: any) => {
      const newLayouts = { ...prev };
      Object.keys(newLayouts).forEach((key) => {
        const currentLayout = newLayouts[key] || [];
        newLayouts[key] = [
          ...currentLayout,
          { i: id, x: 0, y: Infinity, w: defaults.w, h: defaults.h }
        ];
      });
      return newLayouts;
    });
  }, []);

  const removeWidget = useCallback((id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
    setLayouts((prev: any) => {
      const newLayouts = { ...prev };
      Object.keys(newLayouts).forEach((key) => {
        newLayouts[key] = (newLayouts[key] as any[]).filter((l: any) => l.i !== id);
      });
      return newLayouts;
    });
  }, []);

  const toggleEditMode = useCallback(() => {
    setIsEditMode((prev) => !prev);
  }, []);

  const updateLayout = useCallback((currentLayout: Layout[], allLayouts: { [key: string]: Layout[] }) => {
    console.log(allLayouts);
    setLayouts(allLayouts);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        layouts,
        widgets,
        isEditMode,
        addWidget,
        removeWidget,
        toggleEditMode,
        updateLayout,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
