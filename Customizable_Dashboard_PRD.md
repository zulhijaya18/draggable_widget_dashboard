# Product Requirements Document (PRD)

# Project Name

Customizable Dashboard Application (iCloud-Inspired)

------------------------------------------------------------------------

# 1. Product Overview

## 1.1 Purpose

The goal of this project is to build a modular, customizable dashboard
application inspired by the layout flexibility of iCloud.com.

Users can: - Add widgets - Rearrange widgets using drag-and-drop -
Resize widgets - Remove widgets - Persist layout preferences - Switch
between edit and view modes

The system must be scalable, maintainable, and support future expansion.

------------------------------------------------------------------------

# 2. Objectives

-   Deliver a flexible, grid-based dashboard layout
-   Allow user-specific customization
-   Ensure layout persistence
-   Maintain high performance during drag and resize interactions
-   Provide clean and modern UI

------------------------------------------------------------------------

# 3. Target Users

-   Internal business users
-   Administrators
-   Power users needing workspace customization

------------------------------------------------------------------------

# 4. Technical Architecture

## 4.1 Frontend Stack

-   React
-   TypeScript (recommended)
-   Context API for state management
-   react-grid-layout (primary grid system)
-   react-draggable (optional for custom draggable components)
-   CSS Modules or TailwindCSS (optional)

## 4.2 Data Persistence

Phase 1: - LocalStorage-based persistence

Phase 2: - Backend API integration

------------------------------------------------------------------------

# 5. Application Structure

    root/
     ├── constants/
     ├── components/
     ├── pages/
     ├── context/
     ├── utils/
     ├── services/

------------------------------------------------------------------------

# 6. Functional Requirements

## 6.1 Dashboard Grid System

The dashboard must use a responsive grid layout powered by
`react-grid-layout`.

### Requirements

-   12-column grid system
-   Draggable widgets
-   Resizable widgets
-   Snap-to-grid behavior
-   Collision handling
-   Smooth animations
-   Responsive breakpoints

### Breakpoints

-   lg: 1200px
-   md: 996px
-   sm: 768px
-   xs: 480px

### Layout Settings

-   Row height: 30px
-   Margin: 16px

------------------------------------------------------------------------

## 6.2 Widget System

Widgets are modular components that can be dynamically rendered and
configured.

Each widget must:

-   Have a unique ID
-   Have a defined type
-   Include layout metadata
-   Be independently removable

### Widget Configuration Model

``` ts
interface WidgetConfig {
  id: string
  type: string
  title: string
  defaultSize: {
    w: number
    h: number
  }
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
}
```

------------------------------------------------------------------------

## 6.3 Initial Widgets (MVP)

-   Profile Widget
-   Notes Widget
-   File/Drive Widget
-   Chart Widget (mock data)
-   Custom Text Widget

------------------------------------------------------------------------

## 6.4 Add Widget Feature

Users must be able to add widgets dynamically.

### Behavior

-   "Add Widget" button visible in header
-   Opens modal or side drawer
-   Displays list of available widgets
-   On selection:
    -   Widget is added to layout
    -   Automatically placed in first available grid slot
    -   State updates immediately

------------------------------------------------------------------------

## 6.5 Drag & Resize Behavior

Enabled only in Edit Mode.

### Requirements

-   Smooth drag interaction
-   Resize handles visible
-   Prevent overlapping conflicts
-   Animate repositioning

------------------------------------------------------------------------

## 6.6 Remove Widget

-   Delete button visible in Edit Mode
-   Clicking removes widget from layout
-   Layout state updates automatically
-   Changes persisted immediately

------------------------------------------------------------------------

## 6.7 Edit Mode vs View Mode

### Edit Mode

-   Drag enabled
-   Resize enabled
-   Delete enabled
-   Grid background visible

### View Mode

-   Layout locked
-   Drag disabled
-   Resize disabled
-   Clean display mode

------------------------------------------------------------------------

## 6.8 Layout Persistence

### Phase 1

-   Layout stored in LocalStorage
-   Layout loaded on application mount

### Phase 2

-   Layout stored per user via backend API

### Data Model

``` ts
interface SavedLayout {
  userId: string
  layout: Layout[]
  updatedAt: string
}
```

------------------------------------------------------------------------

# 7. State Management Design

Located in: `context/DashboardContext.tsx`

### Global State Shape

``` ts
{
  layouts: Layout[]
  widgets: WidgetInstance[]
  isEditMode: boolean
}
```

### Available Actions

-   ADD_WIDGET
-   REMOVE_WIDGET
-   UPDATE_LAYOUT
-   TOGGLE_EDIT_MODE
-   LOAD_LAYOUT
-   RESET_LAYOUT

------------------------------------------------------------------------

# 8. Component Architecture

## Pages

-   DashboardPage.tsx

## Components Structure

    components/
     ├── Dashboard/
     │    ├── DashboardGrid.tsx
     │    ├── WidgetRenderer.tsx
     │    ├── AddWidgetModal.tsx
     │    ├── DashboardHeader.tsx
     │
     ├── Widgets/
     │    ├── ProfileWidget.tsx
     │    ├── NotesWidget.tsx
     │    ├── DriveWidget.tsx
     │    ├── ChartWidget.tsx
     │    ├── TextWidget.tsx
     │
     ├── UI/
     │    ├── Modal.tsx
     │    ├── Button.tsx
     │    ├── Card.tsx

------------------------------------------------------------------------

# 9. Utility Modules

## constants/

-   widgetTypes.ts
-   breakpoints.ts
-   defaultLayouts.ts

## utils/

-   generateWidgetId.ts
-   findEmptyPosition.ts
-   saveToStorage.ts
-   loadFromStorage.ts
-   debounce.ts

## services/

-   dashboardService.ts
    -   saveLayout()
    -   getLayout()

------------------------------------------------------------------------

# 10. Non-Functional Requirements

-   Initial layout load \< 1 second
-   Drag latency below 16ms frame drop
-   Clean and modular codebase
-   Easily extendable widget system
-   Maintain performance with up to 50 widgets

------------------------------------------------------------------------

# 11. Development Phases

## Phase 1 (MVP)

-   Grid layout implementation
-   Add/remove widgets
-   Drag and resize
-   Edit mode toggle
-   LocalStorage persistence

## Phase 2 (TBD)

-   Backend integration
-   Role-based dashboard access
-   Widget configuration panel
-   Real data integration

## Phase 3 (TBD)

-   Shared dashboards
-   Dashboard templates
-   Widget marketplace
-   Dark mode
-   Undo/Redo functionality

------------------------------------------------------------------------

# 12. Risks & Constraints

-   Performance degradation with large number of widgets
-   Complex collision management
-   Limited mobile drag UX

------------------------------------------------------------------------

# 13. Definition of Done

The feature is considered complete when users can:

-   Add widgets
-   Drag widgets
-   Resize widgets
-   Remove widgets
-   Toggle edit mode
-   Refresh page without losing layout
-   Experience smooth interactions without lag
