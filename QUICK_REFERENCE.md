# iKanban Quick Reference Card

## 🚀 Getting Started (Copy-Paste Ready)

```bash
cd c:\Development\IKanban
npm install
npm run dev
```

Then open: **http://localhost:3000**

---

## 📋 File Locations

| What I Want | Where To Go |
|-----------|-----------|
| Change colors | `tailwind.config.ts` → `colors` section |
| Change app title | `app/layout.tsx` |
| Add default tasks | `lib/hooks/useBoard.ts` → `defaultBoardState` |
| Add default columns | `lib/hooks/useBoard.ts` → `defaultBoardState` |
| Change animations | `app/globals.css` or Tailwind config |
| Add favicon | `public/favicon.ico` |
| Change fonts | `app/globals.css` → `body` section |
| Main page content | `app/page.tsx` |
| Board logic | `lib/hooks/useBoard.ts` |

---

## 🎨 Colors Quick Edit

In `tailwind.config.ts`, change these:

```typescript
colors: {
  primary: {
    400: '#f472b6',  // Light pink → Change this
    500: '#ec4899',  // Main pink → Change this
    600: '#db2777',  // Dark pink → Change this
  },
  accent: {
    light: '#fef3c7',    // Light → Change this
    DEFAULT: '#fde047',  // Main → Change this
  },
}
```

---

## 🎯 Common Tasks

### Add Default Tasks
In `lib/hooks/useBoard.ts`, modify:

```typescript
const defaultBoardState: BoardState = {
  columns: {
    'todo': {
      // ... existing config
      tasks: ['task-1', 'task-2'],  // Add task IDs
    }
  },
  tasks: {
    'task-1': {
      id: 'task-1',
      title: 'Your Task Title',
      description: 'Task description',
      notes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    'task-2': { /* ... */ }
  }
}
```

### Add Default Columns
In `lib/hooks/useBoard.ts`:

```typescript
const defaultBoardState: BoardState = {
  columns: {
    'backlog': {
      id: 'backlog',
      title: 'Backlog',
      color: 'blue',
      tasks: [],
      createdAt: new Date().toISOString(),
    },
    // Add more here
  },
  tasks: {}
}
```

### Hide Settings Button
In `components/BoardWithDragDrop.tsx`:

```typescript
// Find this line:
<button className="p-3 hover:bg-white/50...">

// Replace with:
{/* Settings button hidden for now */}
```

### Change App Title
In `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'My Custom Title',  // Change this
  description: 'Your custom description',  // Change this
}
```

---

## 🎭 Component Structure

```
App
└── BoardWithDragDrop
    ├── Header (Title + Stats)
    ├── DndContext (Drag & Drop)
    │   ├── Column 1
    │   │   ├── Task 1
    │   │   ├── Task 2
    │   │   └── Add Task Input
    │   ├── Column 2
    │   │   └── ...
    │   └── Add Column Button
    └── TaskModal (Edit Modal)
```

---

## 🔑 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Enter | Submit/Add |
| Escape | Cancel/Close |
| Click & Drag | Move card |
| Hover | Show options |

---

## 🎨 Tailwind Color Classes

Used in the app:

- `text-primary-600` - Text color
- `bg-primary-500` - Background
- `border-primary-400` - Border
- `hover:bg-primary-400` - Hover state
- `focus:ring-primary-400` - Focus state

---

## 📁 Key Files & What They Do

| File | Purpose |
|------|---------|
| `page.tsx` | Main page loads BoardWithDragDrop |
| `BoardWithDragDrop.tsx` | Main kanban board logic |
| `ColumnComponent.tsx` | Single column display |
| `TaskCard.tsx` | Single task card |
| `TaskModal.tsx` | Task editing modal |
| `useBoard.ts` | State management & localStorage |
| `types.ts` | TypeScript type definitions |

---

## 🚀 Deploy in 2 Minutes

```bash
npm install -g vercel
vercel
```

Answer the prompts, and your app is live!

---

## 💾 Database Location

All data stored in browser:

```javascript
// View data in browser console:
localStorage.getItem('ikanban-board-state')

// Clear all data:
localStorage.removeItem('ikanban-board-state')
```

---

## 🐛 Debugging Tips

```javascript
// In browser console:

// View current board state
localStorage.getItem('ikanban-board-state')

// Clear and reset
localStorage.clear()

// Reload page
location.reload()
```

---

## 📊 Type Reference

```typescript
// Task
{
  id: string
  title: string
  description: string
  notes: string[]
  createdAt: string
  updatedAt: string
}

// Column
{
  id: string
  title: string
  color: 'pink' | 'purple' | 'blue' | 'green' | 'yellow' | 'orange' | 'red'
  tasks: string[] // Task IDs
  createdAt: string
}

// ColorOption types
'pink' | 'purple' | 'blue' | 'green' | 'yellow' | 'orange' | 'red'
```

---

## ⚙️ npm Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check code quality
npm install      # Install dependencies
npm update       # Update all packages
```

---

## 🎨 Customization Priority

1. **Easy (5 min)** - Colors, title, icons
2. **Medium (30 min)** - Default data, column names
3. **Hard (1+ hour)** - New features, components

---

## 📚 Docs Quick Links

Inside your project:

- `README.md` - Overview
- `GETTING_STARTED.md` - Beginner guide
- `SETUP.md` - Technical details
- `FEATURES.md` - Feature list
- `NEXT_STEPS.md` - What to do next
- `PROJECT_SUMMARY.md` - Complete guide

---

## 🆘 Stuck?

1. Check browser console (F12)
2. Check the error message
3. Read SETUP.md or GETTING_STARTED.md
4. Check code comments
5. Review docs folder

---

## ✨ Feature Flags (Ready for Future)

In `.env.example`:

```
NEXT_PUBLIC_ENABLE_CLOUD_SYNC=false      # Future: Cloud sync
NEXT_PUBLIC_ENABLE_AUTH=false             # Future: User accounts
```

---

## 🎯 Next Actions

- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open browser to localhost:3000
- [ ] Create a test task
- [ ] Drag it between columns
- [ ] Celebrate! 🎉

---

## 💡 Pro Tips

1. **Customize before deploying** - Don't deploy defaults
2. **Test drag-drop** - Most critical feature
3. **Check localStorage** - Make sure data persists
4. **Mobile test** - Open on phone to check responsive
5. **Share early** - Get feedback before major changes

---

## 📞 Still Need Help?

Everything is documented:

- Code has comments explaining logic
- Files are well-organized
- Docs answer most questions
- Component structure is simple

Just read the docs first! 📖

---

**Last updated: 2024**
**iKanban v0.1.0**

🚀 Happy coding!
