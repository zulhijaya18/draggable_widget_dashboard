# POC Dashboard Widget

A modular, customizable dashboard application inspired by iCloud.com. This proof-of-concept demonstrates a flexible grid-based layout where users can add, rearrange, resize, and remove premium widgets with full persistence.

## ✨ Features

- **Responsive Grid**: Powered by `react-grid-layout`, supporting various breakpoints (Desktop, Tablet, Mobile).
- **Edit/View Modes**: Seamlessly toggle between a clean viewing experience and a customization mode.
- **Add Widget System**: Dynamic modal to select and inject new widgets into the dashboard.
- **Persistence**: All layout changes and widget instances are automatically saved to `LocalStorage`.
- **Card-Level Dragging**: Intuitive interaction where any part of the widget card acts as a drag handle.
- **Premium Aesthetics**: Built with Tailwind CSS v4, Inter typography, glassmorphism effects, and smooth micro-animations.

## 🛠 Tech Stack

- **Core**: React 19, TypeScript, Vite 7
- **Grid System**: `react-grid-layout`
- **Styling**: Tailwind CSS v4 (using the official Vite plugin)
- **Icons**: `lucide-react`
- **Utilities**: `clsx`, `tailwind-merge`

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+)
- `pnpm` (recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/zulhijaya18/draggable_widget_dashboard.git

# Install dependencies
pnpm install
```

### Development

```bash
pnpm dev
```

### Production Build

```bash
pnpm build
```

## 📂 Project Structure

- `src/components/Dashboard`: Core dashboard components (Header, Grid, Renderer, Add Modal).
- `src/components/Widgets`: Individual widget implementations (Profile, Notes, Drive, etc.).
- `src/components/UI`: Reusable interface components (Button, Card, Modal).
- `src/context`: State management via `DashboardContext`.
- `src/utils`: Helper functions for LocalStorage persistence.
- `src/constants`: Configuration for widget types, grid breakpoints, and default sizes.

## 💾 Data Persistence

The application maintains two keys in `LocalStorage`:

1. `dashboard_widgets`: Stores the identity, type, and title of active widgets.
2. `dashboard_layouts`: Stores the coordinate and dimension data (`x, y, w, h`) for all breakpoints.
