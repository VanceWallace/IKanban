# iKanban Setup Guide

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- `next` - React framework
- `react` & `react-dom` - React libraries
- `tailwindcss` - Utility-first CSS
- `@dnd-kit/*` - Drag and drop libraries
- `framer-motion` - Animation library
- `lucide-react` - Icon library

### 2. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
iKanban/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout wrapper
│   ├── globals.css           # Global styles
│   ├── providers.tsx         # React providers
│
├── components/
│   ├── BoardWithDragDrop.tsx # Main kanban board with drag-drop
│   ├── ColumnComponent.tsx   # Column/swimlane component
│   ├── TaskCard.tsx          # Individual task card
│   ├── TaskModal.tsx         # Task editing modal
│
├── lib/
│   ├── hooks/
│   │   └── useBoard.ts       # Main board state management hook
│   ├── types.ts              # TypeScript type definitions
│   └── utils.ts              # Utility functions
│
├── public/
│   └── favicon.ico           # App icon
│
├── tailwind.config.ts        # Tailwind configuration
├── next.config.js            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── postcss.config.js         # PostCSS configuration
├── package.json              # Project dependencies
└── README.md                 # Documentation
```

## Key Technologies

### Next.js 14 (App Router)
- Modern React framework with file-based routing
- Built-in optimization and performance features
- Server and client component support

### Tailwind CSS v3
- Utility-first CSS framework
- Custom color palette configured in `tailwind.config.ts`
- Responsive design support

### dnd-kit
- Modern, lightweight drag-and-drop library
- Accessible and keyboard-friendly
- Supports touch, mouse, and keyboard input

### Framer Motion
- Smooth animations and transitions
- Layout animations for card movements
- Gesture support

## Key Features Explained

### 1. Board State Management (`lib/hooks/useBoard.ts`)

The `useBoard` hook manages all board state including:
- Columns and their configuration
- Tasks and their properties
- Automatic localStorage persistence

```typescript
const { boardState, addTask, deleteTask, moveTask, ... } = useBoard()
```

### 2. Drag and Drop (`components/BoardWithDragDrop.tsx`)

Implemented using dnd-kit with:
- `DndContext` - Provides drag-drop functionality
- `SortableContext` - Handles reordering within columns
- `PointerSensor` - Configurable drag threshold

### 3. Task Modal (`components/TaskModal.tsx`)

Edit task details including:
- Title and description
- Adding/removing notes
- Timestamps for creation and updates

### 4. Local Storage

Data persists automatically using browser's localStorage API:
- Storage key: `ikanban-board-state`
- Saves after every state change
- Loads on app initialization

## Customization

### Add Custom Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#fdf2f8',
    // ... more shades
  },
  // ... add more color groups
}
```

### Modify Column Colors

Available colors for columns:
- pink, purple, blue, green, yellow, orange, red

Add more in `lib/types.ts`:

```typescript
export type ColorOption = 'pink' | 'purple' | 'blue' | ... | 'myColor'

export const ColorTailwind: Record<ColorOption, string> = {
  myColor: 'border-mycolor-400',
}
```

### Change Default Columns

Edit `lib/hooks/useBoard.ts`:

```typescript
const defaultBoardState: BoardState = {
  columns: {
    'backlog': { ... },
    'todo': { ... },
    'in-progress': { ... },
    'review': { ... },
    'done': { ... },
  },
}
```

### Adjust Animation Speed

Edit `app/globals.css` or `tailwind.config.ts`:

```css
.transition-smooth {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); /* Change 0.3s */
}
```

## Development Tips

### Hot Reload
The dev server automatically reloads when you save files

### TypeScript
Full TypeScript support - type-safe component development

### React DevTools
Install React DevTools browser extension for debugging

### Performance
- Framer Motion layout animations are GPU-accelerated
- Memoization prevents unnecessary re-renders
- Virtual scrolling could be added for many tasks

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- Netlify
- AWS Amplify
- Docker containers
- Any Node.js hosting

## Troubleshooting

### Tasks not saving?
- Check browser's localStorage is enabled
- Open DevTools → Application → Local Storage
- Look for `ikanban-board-state` key

### Drag-drop not working?
- Ensure JavaScript is enabled
- Check browser compatibility (modern browsers required)
- Check console for errors

### Styling looks off?
- Clear browser cache
- Rebuild with `npm run build`
- Check Tailwind config is loaded

### Performance issues with many tasks?
- Consider implementing virtual scrolling
- Optimize images/resources
- Check React DevTools Profiler

## Future Enhancements

- [ ] Cloud backend (Firebase, Supabase)
- [ ] User authentication
- [ ] Team collaboration
- [ ] Export/import (JSON, CSV)
- [ ] Custom themes & dark mode
- [ ] Task filters & search
- [ ] Recurring tasks
- [ ] Due dates & notifications
- [ ] Activity timeline
- [ ] Undo/redo functionality

## Getting Help

1. Check the README.md for overview
2. Review component code comments
3. Check browser console for errors
4. Search Next.js and Tailwind documentation

## License

MIT - Feel free to use and modify!

---

Happy coding! 🎉
