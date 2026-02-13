# 📝 SmartVault - Advanced Notes CRUD Application

![SmartVault Preview](public/assets/icons/previewnotes.png)

> A **modern, feature-rich note-taking application** built with React, TypeScript, and Vite. Supports full **CRUD operations** (Create, Read, Update, Delete) with advanced features like tags, color customization, multiple images, vault security, and optional AI-powered image enhancement.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)

---

## ✨ Features

### 🎯 Core CRUD Operations

- **CREATE** - Add new notes with title, content, and optional images
- **READ** - View, search, and filter notes by title, content, or tags
- **UPDATE** - Edit note content, tags, colors, pin status, and visibility
- **DELETE** - Soft delete to trash with restore option, or permanent deletion

### 🎨 Advanced Features

- **📌 Pinning** - Pin important notes to keep them at the top
- **🏷️ Tags/Categories** - Organize notes with multiple tags
- **🎨 Color Customization** - Choose from 12 colors for each note
- **🖼️ Multiple Images** - Attach multiple images to a single note
- **🔒 Secure Vault** - PIN-protected hidden notes for privacy
- **🔍 Smart Search** - Search by title, content, or tags
- **🌓 Dark Mode** - Beautiful light/dark theme with persistence
- **📱 Mobile-Friendly** - Swipe gestures (right to pin, left to trash)
- **📊 Statistics Dashboard** - View note counts and storage usage
- **🤖 AI Image Enhancement** (Optional) - Transform images with Google Gemini

### 🛡️ Security & Privacy

- **Local-First** - All data stored in browser localStorage
- **PIN Protection** - 4-digit PIN for vault access
- **No Backend** - Zero server-side storage or tracking
- **Privacy Focused** - Your notes never leave your device (except for optional AI features)

---

## 📸 Screenshots

> _Beautiful, modern interface with comprehensive CRUD functionality_

### Main Notes View

- Grid layout showing all notes
- Color-coded borders and tags
- Statistics dashboard at the top
- Quick actions on each card

### Note Editor

- Tags input with auto-categorization
- Multiple image uploads with validation
- Color picker with 12 preset colors
- AI enhance button (when API key configured)

### Mobile Experience

- Fully responsive design
- Swipe gestures for quick actions
- Touch-optimized controls

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (required for Vite 6 and React 19)
- **npm**, **pnpm**, or **yarn** package manager

### Installation

1. **Clone or download the project**

   ```bash
   cd smart-vault-text-and-photo-notes-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Configure environment variables (Optional)**

   For AI image enhancement features, create a `.env` file:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Gemini API key:

   ```
   GEMINI_API_KEY=your_api_key_here
   ```

   > **Get an API key:** Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   >
   > **Note:** The app works perfectly without an API key—you just won't have AI image editing features.

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173` (or the port shown in terminal)

5. **Build for production**

   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 📖 Usage Guide

### Creating Notes (CREATE)

1. Click the floating **+** button at the bottom-right
2. Enter a **title** (optional)
3. Add **content** (text)
4. Add **tags** by typing and pressing Enter or clicking "Add"
5. Upload **multiple images** using the image icon
6. Choose a **color** for your note using the palette icon
7. Toggle **pin** to keep note at top
8. If vault is unlocked, toggle **hidden** to protect sensitive notes
9. Click **Save**

### Viewing Notes (READ)

- **Browse** - All notes displayed in a responsive grid
- **Search** - Use the search bar to filter by title, content, or tags
- **Click** any note card to open and view full details
- **Statistics** - View total notes, pinned, hidden, trashed, and storage used

### Editing Notes (UPDATE)

1. Click on any note card to open the editor
2. Modify **title**, **content**, **tags**, **images**, or **color**
3. Toggle **pin** or **hidden** status
4. Click **Save** to update

### Deleting Notes (DELETE)

- **Soft Delete (Trash)**
  - Swipe note left on mobile, or
  - Click trash icon
  - Note moves to Trash view
  - Can be restored later

- **Restore from Trash**
  1. Navigate to Trash view (trash icon in header)
  2. Click "Restore" button on any note
  3. Note returns to active notes

- **Permanent Delete**
  1. In Trash view, click "Delete Forever"
  2. Confirm deletion
  3. Note is permanently removed

### Using Tags for Organization

- Add multiple tags to each note
- Tags appear as colored badges on note cards
- Search includes tag matching
- Great for categorizing (e.g., #work, #personal, #ideas)

### Customizing Note Colors

- Click the palette icon in the editor
- Choose from 12 preset colors
- Notes display with colored borders on the grid
- Helps visually organize and prioritize

### Uploading Multiple Images

- Click image icon in editor
- Select one or multiple image files (JPG, PNG, GIF, WebP)
- Maximum 5MB per image
- Images display as thumbnails on note cards
- Up to 3 images shown, with count badge for more

### AI Image Enhancement (Optional)

> **Requires:** Gemini API key in `.env` file

1. Add an image to your note
2. Type a description in the AI prompt field (e.g., "add a sunset background")
3. Click **Enhance** button
4. Wait for AI to process
5. Enhanced image replaces original

### Vault & Hidden Notes

1. Click **Unlock Vault** button in header
2. Set a 4-digit PIN (first time) or enter existing PIN
3. Vault unlocks—eye icon appears in editor
4. Toggle eye icon to hide/unhide notes
5. Hidden notes only visible when vault is unlocked
6. Click **Vault Unlocked** button to lock again

### Theme Toggle

- Click sun/moon icon in header
- Switches between light and dark mode
- Preference is saved and persists across sessions

---

## 🗂️ Project Structure

```
smart-vault-text-and-photo-notes-app/
├── components/
│   ├── ErrorBoundary.tsx        # React error boundary
│   ├── Header.tsx                # Top navigation bar
│   ├── NoteCard.tsx              # Note display card (READ/DELETE)
│   ├── NoteEditor.tsx            # Note creation/editing modal (CREATE/UPDATE)
│   ├── Statistics.tsx            # Dashboard statistics
│   ├── Spinner.tsx               # Loading indicator
│   └── icons/                    # SVG icon components
│       ├── EyeIcon.tsx
│       ├── EyeOffIcon.tsx
│       ├── ImageIcon.tsx
│       ├── LockIcon.tsx
│       ├── MagicWandIcon.tsx
│       ├── MoonIcon.tsx
│       ├── NoteIcon.tsx
│       ├── PaletteIcon.tsx
│       ├── PinIcon.tsx
│       ├── PlusIcon.tsx
│       ├── SunIcon.tsx
│       ├── TagIcon.tsx
│       └── TrashIcon.tsx
├── hooks/
│   └── useTheme.ts               # Custom hook for theme management
├── services/
│   └── geminiService.ts          # Google Gemini API integration
├── utils/
│   └── utils.ts                  # Helper functions and validators
├── App.tsx                       # Main app component (CRUD orchestration)
├── index.tsx                     # React entry point
├── index.html                    # HTML template
├── index.css                     # Global styles
├── types.ts                      # TypeScript type definitions
├── PinLockModal.tsx              # Vault PIN modal
├── ThemeToggle.tsx               # Theme switcher component
├── TutorialModal.tsx             # First-run tutorial
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

---

## 💾 Data Storage

All data is stored locally in your browser's `localStorage`:

- **`notes`** - Array of all note objects (active and trashed)
- **`vaultPin`** - Your 4-digit vault PIN (if set)
- **`tutorialSeen`** - Flag to hide tutorial on subsequent visits
- **`theme`** - Your preferred theme (light/dark)

⚠️ **Important:**

- Clearing browser data will delete all notes
- Switching browsers/devices will not sync notes (local-only)
- Notes are stored in plaintext in localStorage
- For sensitive data in production, consider encryption

---

## 🧪 CRUD Operations Explained

### Create (C)

- File: `App.tsx` → `handleSaveNote()` (new notes)
- File: `NoteEditor.tsx` → Full creation interface
- Creates new note with unique ID, timestamps, and all properties
- Validates required fields before saving

### Read (R)

- File: `App.tsx` → `filteredNotes` computed property
- File: `NoteCard.tsx` → Display component
- Filters notes by view (active/trash)
- Implements search across title, content, tags
- Sorts by pin status and update date

### Update (U)

- File: `App.tsx` → `handleSaveNote()` (existing notes)
- File: `App.tsx` → `handleTogglePin()`
- File: `NoteEditor.tsx` → Full editing interface
- Updates note properties and `updatedAt` timestamp
- Preserves `createdAt` and `id`

### Delete (D)

- File: `App.tsx` → `handleTrashNote()` (soft delete)
- File: `App.tsx` → `handleRestoreNote()` (restore)
- File: `App.tsx` → `handleDeletePermanent()` (hard delete)
- Soft delete: Changes status to 'trashed'
- Hard delete: Removes note from array entirely
- Includes confirmation for permanent deletion

---

## 🎨 Color Palette

12 preset colors available for notes:

- White (Default)
- Red, Pink, Purple
- Indigo, Blue, Teal
- Green, Yellow, Orange
- Brown, Grey

Each note's color is stored and displayed as a border/background on the card.

---

## 🔧 Technology Stack

- **React 19.1.1** - UI library with latest features
- **TypeScript 5.8** - Type-safe development
- **Vite 6.2** - Ultra-fast build tool and dev server
- **Tailwind CSS** (CDN) - Utility-first styling
- **Google GenAI SDK** - Optional AI image enhancement
- **LocalStorage API** - Client-side data persistence

---

## 🌐 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)
- ⚠️ Requires modern browser with ES6+ support

---

## ⚡ Performance

- **Optimized rendering** with React.memo for note cards
- **Debounced search** to prevent excessive re-renders
- **Lazy loading** for modals
- **Efficient sorting** with useMemo
- **Small bundle size** - Minimal dependencies

---

## 🐛 Troubleshooting

### Notes not saving

- Check browser console for errors
- Ensure localStorage is not disabled
- Check if storage quota is exceeded
- Try clearing browser cache

### AI features not working

- Verify `.env` file exists with valid `GEMINI_API_KEY`
- Restart dev server after adding `.env`
- Check API key is active at Google AI Studio
- Verify internet connection

### Images won't upload

- Ensure file is JPG, PNG, GIF, or WebP
- Check file size is under 5MB
- Try a different image
- Check browser console for errors

### App won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 📱 Mobile Features

- **Swipe Gestures**
  - Swipe right → Pin note
  - Swipe left → Trash note
- **Touch Optimized**
  - Large tap targets
  - Responsive grid layout
  - Mobile-friendly modals

- **Responsive Design**
  - Adapts to all screen sizes
  - Single column on small screens
  - Optimized touch interactions

---

## 🔐 Security Best Practices

For production use with sensitive data:

1. **Encrypt localStorage data** using Web Crypto API
2. **Implement proper PIN hashing** (currently stored plaintext)
3. **Add session timeouts** for vault auto-lock
4. **Consider backend integration** for sync and backup
5. **Enable HTTPS** in production
6. **Review Google's data policies** before using AI features

---

## 🤝 Contributing

Contributions are welcome! This is a learning project built for demonstration of CRUD operations in React.

### To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes with proper comments
4. Test all CRUD operations
5. Submit a pull request

---

## 📄 License

This project is open source and available for educational purposes.

---

## 🙏 Credits

### Built with ❤️ by **SARSHIJ KARN**

- 🌐 Website: [sarshijkarn.com.np](https://sarshijkarn.com.np)
- 💼 LinkedIn: [Sarshij Karn](https://www.linkedin.com/in/sarshij-karn-1a7766236/)
- 📧 Contact: Available on website

---

## 🎓 Learning Outcomes

This project demonstrates:

- ✅ Full CRUD operations in React
- ✅ TypeScript for type safety
- ✅ Modern React hooks (useState, useEffect, useMemo, useRef)
- ✅ LocalStorage for persistence
- ✅ Component composition and organization
- ✅ Form handling and validation
- ✅ Error boundaries and error handling
- ✅ Responsive design principles
- ✅ File upload and processing
- ✅ Third-party API integration (Gemini)
- ✅ Mobile touch events and gestures
- ✅ Dark mode implementation
- ✅ Custom hooks for reusable logic

---

## 📝 Version History

### v1.0.0 - Enhanced CRUD Edition

- ✅ Full CRUD operations
- ✅ Tags and categories
- ✅ Multiple image support
- ✅ Color customization
- ✅ Statistics dashboard
- ✅ Improved error handling
- ✅ Better code organization
- ✅ Comprehensive documentation

---

## 🎯 Future Enhancements

Potential features for future versions:

- Export/Import notes to JSON
- Markdown support in note content
- Note templates
- Bulk operations (multi-select)
- Cloud sync option
- Sharing notes via link
- Print note functionality
- Note history/versions
- Advanced filtering options
- Keyboard shortcuts

---

<div align="center">

### ⭐ If you find this project helpful, please give it a star!

**Made with passion for learning and sharing knowledge.**

</div>
