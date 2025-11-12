# Getting Started with iKanban

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run the Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

That's it! You now have a fully functional kanban board.

## 📚 Understanding Your App

### What You Get

✅ **Beautiful Kanban Board** - 3 default columns: TODO, In Progress, Completed
✅ **Drag & Drop** - Smooth card movements between columns
✅ **Task Management** - Add, edit, and delete tasks
✅ **Task Notes** - Add multiple notes to any task
✅ **Local Storage** - All data saves automatically
✅ **Custom Columns** - Add/rename/delete columns
✅ **Animations** - Smooth transitions and effects

### File Overview

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main page entry point |
| `components/BoardWithDragDrop.tsx` | Main kanban component |
| `lib/hooks/useBoard.ts` | State management & localStorage |
| `tailwind.config.ts` | Color & style configuration |
| `app/globals.css` | Global CSS & animations |

## 🎯 Common Tasks

### Adding a Task
1. Click **"Add a card"** in any column
2. Type the task title
3. Press Enter

### Editing a Task
1. Click **"Edit"** on a task card
2. Update title, description, or add notes
3. Click **"Save"**

### Moving a Task
1. Click and drag a card
2. Drag it to another column
3. Drop to place it

### Creating a New Column
1. Click **"Add a column"** button
2. Enter column name
3. Click **"Create"**

### Renaming a Column
1. Click the menu icon (⋮) on a column header
2. Select **"Rename"**
3. Enter new name
4. Press Enter

### Deleting a Column
1. Click the menu icon (⋮) on a column header
2. Select **"Delete"**
3. Confirm

## 🎨 Customization

### Change App Colors

Edit `tailwind.config.ts` and find the `colors` section:

```typescript
colors: {
  primary: {
    400: '#f472b6',  // Change this
    500: '#ec4899',  // And this
  },
  // ... more colors
}
```

The whole app uses these colors, so changing them updates everything!

### Change Default Columns

Edit `lib/hooks/useBoard.ts`:

```typescript
const defaultBoardState: BoardState = {
  columns: {
    'custom-1': {
      id: 'custom-1',
      title: 'Backlog',
      color: 'blue',
      tasks: [],
      createdAt: new Date().toISOString(),
    },
    // Add more columns here
  },
  tasks: {},
}
```

### Add More Column Colors

Edit `lib/types.ts`:

```typescript
export type ColorOption = 'pink' | 'purple' | 'blue' | ... | 'teal'

export const ColorTailwind: Record<ColorOption, string> = {
  teal: 'border-teal-400',  // Add this
}
```

## 🔧 Available Commands

```bash
# Development
npm run dev          # Start dev server on localhost:3000

# Production
npm run build        # Build for production
npm start           # Start production server

# Linting
npm run lint        # Check code quality
```

## 📱 Browser Support

Works on:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 15+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 💾 Data Storage

All your data is stored in your browser's Local Storage:

**To view your data:**
1. Open DevTools (F12)
2. Go to **Application** tab
3. Click **Local Storage**
4. Look for key: `ikanban-board-state`

**To reset your data:**
```javascript
// In browser console
localStorage.removeItem('ikanban-board-state')
location.reload()
```

**To export your data:**
```javascript
// In browser console
console.log(JSON.parse(localStorage.getItem('ikanban-board-state')))
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag-and-drop the .next folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Q: Tasks aren't saving?
**A:** Check that localStorage is enabled in your browser settings.

### Q: Drag and drop not working?
**A:** Try refreshing the page. Ensure JavaScript is enabled.

### Q: Styles look weird?
**A:** Clear cache with Ctrl+Shift+Delete and refresh.

### Q: Can't find the app?
**A:** Make sure the dev server is running:
```bash
npm run dev
```

## 📖 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [dnd-kit Docs](https://docs.dndkit.com)
- [Framer Motion Docs](https://www.framer.com/motion/)

## 🎓 Next Steps

1. ✅ Get the app running (you're here!)
2. 📝 Create some tasks and explore
3. 🎨 Customize colors and columns
4. 🚀 Deploy to Vercel or Netlify
5. 🔧 Add more features (see SETUP.md)

## 💡 Tips & Tricks

- **Dark mode theme?** Create a new color scheme in `tailwind.config.ts`
- **More animations?** Check out Framer Motion examples in the code
- **Speed up drag?** Reduce drag threshold in `BoardWithDragDrop.tsx`
- **Custom icons?** Replace Lucide icons with your own

## ❓ Still Have Questions?

Check out these files:
- `README.md` - Full feature overview
- `SETUP.md` - Detailed setup guide
- Component files - Well-commented code

---

**Ready to start?** Run `npm run dev` and begin kanban-ing! 🎉
