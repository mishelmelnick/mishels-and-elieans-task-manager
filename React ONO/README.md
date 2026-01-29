# React ONO - Premium Mission Manager

A modern, sleek, and premium mission management application built with React, featuring a stunning glassmorphism design and smooth mobile-inspired interactions.

## Stack
- **Framework**: React 19.2
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with CSS Variables and Global Design System
- **Testing**: Vitest + React Testing Library

## Project Structure and Files

### Core Files
- `index.html`: The main entry point HTML file.
- `src/main.jsx`: Bootstraps the React application.
- `src/App.jsx`: Main application container managing state and high-level layout.
- `src/App.css`: Global layout styles and app-wide container designs.
- `src/index.css`: Central design system with CSS variables, typography, and glassmorphism tokens.

### Components
- `src/components/add/Add.jsx`: Input component for creating new missions.
- `src/components/add/Add.css`: Styles for the glassmorphism input and add button.
- `src/components/filter/Filter.jsx`: Filter controls for all/active/completed missions.
- `src/components/filter/Filter.css`: Premium button group styles for filtering.
- `src/components/list/List.jsx`: Container for rendering the list of missions.
- `src/components/list/List.css`: Layout styles for the mission list hierarchy.
- `src/components/item/Item.jsx`: Individual mission card with edit/delete/complete actions.
- `src/components/item/Item.css`: Sleek card design for mission entries.
- `src/components/counter/Counter.jsx`: Statistical widgets showing mission progress.
- `src/components/counter/Counter.css`: Badge-style layouts for statistics.
- `src/components/Bonus/Bonus.jsx`: Utility actions like bulk deletion.
- `src/components/Bonus/Bonus.css`: Styling for secondary utility buttons.
- `src/components/modal/Modal.jsx`: Dialog for editing existing mission text.
- `src/components/modal/Modal.css`: Premium blur-background overlay for editing.
- `src/components/alert/Alert.jsx`: Confirmation dialog for destructive actions.
- `src/components/alert/Alert.css`: User-friendly confirmation overlay.

### Tests
- `src/tests/App.test.jsx`: Integration tests for the full application flow.
- `src/tests/AddMission.test.jsx`: Unit tests for the mission creation input.
- `src/tests/MissionItem.test.jsx`: Component tests for individual mission items.
- `src/tests/FilterMissions.test.jsx`: Tests for the filtering logic and UI.

### Assets
- `src/assets/`: Directory for fonts and images.
- `styleApp.JPG`: Original design inspiration image.

## Getting Started
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Run tests: `npm test`
