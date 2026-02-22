export const WIDGET_TYPES = {
    PROFILE: 'profile',
    NOTES: 'notes',
    DRIVE: 'drive',
    CHART: 'chart',
    TEXT: 'text',
} as const;

export type WidgetType = typeof WIDGET_TYPES[keyof typeof WIDGET_TYPES];

export const BREAKPOINTS = {
    lg: 1200,
    md: 996,
    sm: 768,
    xs: 480,
    xxs: 0,
};

export const COLS = {
    lg: 12,
    md: 10,
    sm: 6,
    xs: 4,
    xxs: 2,
};

export const ROW_HEIGHT = 30;
export const MARGIN: [number, number] = [16, 16];

export const WIDGET_DEFAULTS = {
    [WIDGET_TYPES.PROFILE]: { w: 4, h: 8 },
    [WIDGET_TYPES.NOTES]: { w: 4, h: 8 },
    [WIDGET_TYPES.DRIVE]: { w: 6, h: 8 },
    [WIDGET_TYPES.CHART]: { w: 6, h: 8 },
    [WIDGET_TYPES.TEXT]: { w: 4, h: 6 },
};
