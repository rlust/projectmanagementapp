# 📋 Neo Brutalism Kanban Board

A beautiful, fully-functional project management Kanban board built with Next.js, React, TypeScript, and Tailwind CSS v4.

## ✨ Features

### Core Functionality
- ✅ **Kanban Board** with customizable columns (TODO, In Progress, Completed, +more)
- ✅ **Drag & Drop Cards** between columns with smooth animations
- ✅ **Create/Edit/Delete** tasks and notes
- ✅ **Local Storage** persistence - your data stays even after refresh
- ✅ **Card Notes System** - add multiple notes to each task
- ✅ **Dynamic Columns** - add and remove columns as needed

### Design & UX
- 🎨 **Neo Brutalism Aesthetic** with bold colors and thick borders
  - Red: `#ff6666`
  - Yellow: `#ffff33`
  - Blue: `#3399ff`
  - Dark: `#1a1a1a`
- ✨ **Smooth Animations** powered by Framer Motion
  - Card drag animations with scale, rotation, and shadows
  - Column entrance/exit transitions
  - Hover effects and visual feedback
- 🎯 **Responsive Design** works on all screen sizes
- ⌨️ **Keyboard Support** for drag and drop operations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd /Users/randylust/claudecode
npm install  # Already done
npm run dev  # Start development server
```

The app will be available at **http://localhost:3000**

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
/app
  ├── layout.tsx          # Root layout with metadata
  ├── page.tsx            # Main page entry point
  └── globals.css         # Global styles and CSS utilities
/components
  ├── KanbanBoard.tsx     # Main board logic and state management
  ├── Column.tsx          # Droppable column component
  ├── Card.tsx            # Draggable card component
  └── CardModal.tsx       # Edit card and notes modal
/lib
  ├── types.ts            # TypeScript interfaces and types
  └── storage.ts          # LocalStorage utilities
```

## 🎮 How to Use

### Creating Tasks
1. Click the **"Add Card"** button in any column
2. Enter the task title in the modal
3. The card will be added to that column

### Adding Notes
1. Click the **Edit** button (pencil icon) on any card
2. In the modal, scroll to the "Notes" section
3. Type your note and click **"Add Note"**
4. Edit or delete notes as needed

### Moving Tasks
1. **Drag** a card to move it between columns
2. The card will smoothly animate to its new location
3. Changes are automatically saved to local storage

### Adding Columns
1. Click the **"Add Column"** button at the end
2. The new column will be created
3. You can delete custom columns using the trash icon

### Editing Tasks
1. Click the **Edit** button on any card
2. Change the title (saves on blur)
3. Manage notes in the modal
4. Close the modal to finish editing

## 🎨 Styling & Customization

The app uses a Neo Brutalism design with custom Tailwind configuration.

### Colors (in `tailwind.config.ts`)
```typescript
'neo-red': '#ff6666',
'neo-yellow': '#ffff33',
'neo-blue': '#3399ff',
'neo-black': '#000000',
'neo-white': '#ffffff',
'neo-dark': '#1a1a1a',
```

### Custom Shadows
- `shadow-neo`: 4px 4px offset
- `shadow-neo-lg`: 6px 6px offset
- Drag shadow: Red glow with 50px radius

### Animations
- Card entry: Scale and fade animation
- Card hover: -4px Y-axis lift
- Card drag: 1.08x scale, 3° rotation, enhanced shadow
- Column transitions: Spring animations with 30ms damping

## 🔧 Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe code
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion 12** - Animation library
- **@dnd-kit** - Modern drag-and-drop library
- **Lucide React** - Icon library

## 💾 Data Management

### Local Storage
- Board state is automatically saved to `localStorage.kanban-board`
- Data persists between browser sessions
- JSON structure includes columns, cards, and notes

### State Management
- React hooks (`useState`, `useEffect`, `useCallback`)
- Custom storage utilities for persistence
- Optimistic updates with proper hydration

## 🐛 Troubleshooting

### Cards Not Appearing
- Clear browser cache or do a hard refresh (Cmd+Shift+R on Mac)
- Check DevTools console for JavaScript errors
- Restart dev server: `npm run dev`

### Drag & Drop Not Working
- Ensure JavaScript is enabled
- Try refreshing the page
- Check browser compatibility (supports all modern browsers)

### Changes Not Saving
- Check browser's localStorage is enabled
- Open DevTools → Application → Storage → Local Storage
- Look for "kanban-board" key

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Rebuild: `npm run build`

## 📝 Development

### Running Tests
Tests can be added with Jest. Currently no tests configured.

### Code Style
- ESLint configured for Next.js
- TypeScript strict mode enabled
- Code should follow React best practices

### Common Development Tasks

```bash
# Development
npm run dev

# Build production bundle
npm run build

# Run production build locally
npm start

# Check for linting errors
npm run lint

# Format code (add to package.json if needed)
npx prettier --write .
```

## 🎯 Future Enhancements

Potential features to add:
- [ ] User authentication
- [ ] Cloud synchronization
- [ ] Collaboration/multi-user
- [ ] Board templates
- [ ] Card images and attachments
- [ ] Task due dates and reminders
- [ ] Search and filtering
- [ ] Custom card colors/labels
- [ ] Keyboard shortcuts
- [ ] Dark/Light theme toggle

## 📄 License

This project is open source and available under the ISC License.

## 🙋 Support

For issues or questions:
1. Check this README
2. Review the code comments
3. Check browser console for errors
4. Try clearing cache and restarting

---

**Happy organizing! 🚀**
