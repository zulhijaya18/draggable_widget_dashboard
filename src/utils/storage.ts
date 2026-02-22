/**
 * Data Structures stored in LocalStorage:
 * 
 * 1. dashboard_widgets:
 *    Array of widget identity objects.
 *    Format: Array<{
 *      id: string;    // Unique timestamp ID (e.g., "177...")
 *      type: string;  // Widget type constant
 *      title: string; // Display title
 *    }>
 * 
 * 2. dashboard_layouts:
 *    Responsive layouts object for react-grid-layout.
 *    Format: {
 *      lg: Array<LayoutItem>,
 *      md: Array<LayoutItem>,
 *      ...
 *    }
 *    Where LayoutItem = {
 *      i: string;      // Matches dashboard_widgets[].id
 *      x: number;      // Grid X position
 *      y: number;      // Grid Y position
 *      w: number;      // Grid width
 *      h: number;      // Grid height
 *      moved?: boolean;
 *      static?: boolean;
 *    }
 */

export const saveToStorage = (key: string, value: any) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error saving to LocalStorage:', error);
    }
};

export const loadFromStorage = <T>(key: string): T | null => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error loading from LocalStorage:', error);
        return null;
    }
};
