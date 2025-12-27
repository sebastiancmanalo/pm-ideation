# PM Ideation Board

A minimalist desktop web application for Product Managers to capture, develop, and organize ideas.

## Features

- **Idea Management**: Create, edit, and delete idea cards with PRD, Vignettes, and Solutions sections
- **Organization**: Search across all fields, filter by completion status, and sort ideas
- **Data Persistence**: All data stored in browser localStorage with export/import functionality
- **Keyboard Shortcuts**: Fast navigation and actions with keyboard shortcuts

## Setup

1. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge)
2. No build step or server required - runs directly from the file system

## Usage

### Creating Ideas

- Click the "+ New Idea" button in the header, or
- Press `N` (when not typing in an input field) to create a new idea
- Click on any idea card to edit it

### Editing Ideas

- Click on an idea card to open the modal
- Edit the title, PRD, Vignettes, or Solutions sections
- Changes auto-save after 300ms of inactivity
- Press `Esc` or click the × button to close the modal

### Organizing Ideas

- **Search**: Type in the search bar to filter ideas by content
- **Filter**: Use the dropdown to show All, Incomplete, or Complete ideas
- **Sort**: Sort by Recently edited, Oldest first, or A-Z

### Export/Import

- **Export**: Click "Export" to download all ideas as a JSON file
- **Import**: Click "Import" to load ideas from a JSON file (merge or replace)

### Keyboard Shortcuts

- `N`: Create new idea (when not typing in an input)
- `Cmd/Ctrl + K`: Focus search bar
- `Esc`: Close modal
- `Cmd/Ctrl + S`: Manual save (auto-save also occurs automatically)

## Status Indicators

- **Empty circle**: Idea has no content in any section
- **Half-filled circle**: Idea has content in some but not all sections
- **Filled circle**: Idea has content in all three sections (PRD, Vignettes, Solutions)

## Data Storage

All data is stored in browser localStorage under the key `pm-ideation-board`. Data persists between browser sessions but is specific to the browser and device.

## Browser Support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Desktop-optimized (no mobile responsive design)

