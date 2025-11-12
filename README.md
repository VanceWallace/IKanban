# iKanban

A beautiful, animated kanban board application for vibe coding projects. Built with Next.js 14, Tailwind CSS v3, and modern drag-and-drop functionality.

## Features

✨ **Beautiful UI** - Bubblegum-inspired design with smooth animations
🎯 **Kanban Board** - TODO, In Progress, and Completed columns (customizable)
🎨 **Drag & Drop** - Smooth, performant card movements between columns
📝 **Task Management** - Add, edit, and delete tasks with descriptions and notes
💾 **Local Storage** - All data persists automatically in your browser
🎭 **Animations** - Framer Motion powered smooth transitions
📱 **Responsive** - Works great on desktop and tablet

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start using the app.

## Usage

### Creating Tasks
1. Click "Add a card" in any column
2. Enter the task title
3. Press Enter or click Add

### Editing Tasks
1. Click "Edit" on a task card
2. Update the title, description, or add notes
3. Click Save

### Managing Columns
1. Click the menu icon (⋮) to rename or delete a column
2. Click "Add a column" to create new columns
3. Drag cards between columns

### Notes
- Notes can be added to any task for additional details
- All data is saved automatically to your browser's local storage

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v3** - Utility-first CSS
- **Framer Motion** - Animations
- **dnd-kit** - Drag and drop
- **Lucide React** - Icons

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   ├── globals.css          # Global styles
│   └── providers.tsx        # App providers
├── components/              # React components
│   ├── BoardWithDragDrop.tsx   # Main board with drag-drop
│   ├── ColumnComponent.tsx  # Column component
│   ├── TaskCard.tsx         # Task card component
│   └── TaskModal.tsx        # Task edit modal
├── lib/
│   ├── hooks/
│   │   └── useBoard.ts      # Board state management
│   ├── types.ts             # TypeScript types
│   └── utils.ts             # Utility functions
└── tailwind.config.ts       # Tailwind configuration
```

## Customization

### Colors
Edit `tailwind.config.ts` to customize the bubblegum color palette:

```typescript
colors: {
  primary: { /* Your colors */ },
  accent: { /* Your colors */ },
  // ... more colors
}
```

### Animations
Modify animation settings in `tailwind.config.ts` or `app/globals.css`

### Column Colors
Columns can have different colored left borders. See `ColumnComponent.tsx` for the color options.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 15+

## Limitations & Future Improvements

Current limitations:
- Data stored in browser local storage only (no cloud sync)
- No user authentication
- Single browser/device only

Potential future features:
- Cloud synchronization
- Team collaboration
- User accounts
- Export/import functionality
- Custom themes
- Dark mode

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ for vibe coding
