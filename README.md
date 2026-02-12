# SmartVault– Text and Photo Notes App

Secure, privacy-first notes that support text and photos, with a local PIN-protected vault and optional AI-powered image enhancements via Google Gemini. Built with React, TypeScript, and Vite.

## Highlights

- Create, edit, and search notes
- Add a photo to a note (stored locally as a data URL)
- Pin important notes; swipe right to pin, left to trash (mobile-friendly)
- Trash and restore notes, or delete permanently
- Hidden notes protected by a vault PIN (stored locally on your device)
- Light/Dark theme toggle, persisted per user
- Optional AI image edits (enhance, apply transformations) using Google Gemini
- Zero backend: notes and PIN are stored in the browser’s localStorage

## Tech Stack

- React 19 + TypeScript
- Vite 6 (dev server, bundler, preview)
- Tailwind CSS (via CDN)
- Google GenAI SDK (@google/genai)

## Project Structure

```
Smart Vault– Text and Photo Notes App/
├─ App.tsx                    # App shell: views, search, vault state, editor modal
├─ index.html                 # Tailwind CDN config + root markup
├─ index.tsx                  # React entry point
├─ components/
│  ├─ Header.tsx             # Top bar: search, navigation (notes/trash), theme toggle
│  ├─ NoteCard.tsx           # Note card with swipe actions, pin/restore/delete
│  ├─ NoteEditor.tsx         # Create/Edit notes, upload image, AI enhance, hide/pin
│  ├─ Spinner.tsx            # Loading indicator
│  └─ icons/                 # SVG icon components
├─ hooks/
│  └─ useTheme.ts            # Persisted light/dark mode hook
├─ services/
│  └─ geminiService.ts       # Google Gemini API wrapper for image edits
├─ PinLockModal.tsx          # PIN input/setup modal for vault
├─ TutorialModal.tsx         # First-run guided tips modal
├─ ThemeToggle.tsx           # Theme switcher
├─ types.ts                  # Note & View types
├─ vite.config.ts            # Env + React plugin configuration
├─ tsconfig.json             # TypeScript configuration
├─ package.json              # Scripts & dependencies
└─ README.md                 # This file
```

## Getting Started

Prerequisites
- Node.js 18+ (Vite 6 and React 19 require modern Node)
- npm, pnpm, or yarn

Install

```bash
npm install
# or
pnpm install
# or
yarn install
```

Configure environment variables

This project uses Google Gemini for optional AI image editing. Create a .env file in the project root with your Gemini API key.

1) Obtain an API key from Google AI Studio.
2) Create .env in the project root with the following variable:

```
GEMINI_API_KEY=YOUR_KEY_HERE
```

Notes
- The app’s service expects process.env.API_KEY at runtime. Vite maps GEMINI_API_KEY to process.env.API_KEY (see vite.config.ts), so only GEMINI_API_KEY is required in your .env.
- Restart the dev server after adding or changing .env files.

Run the app in development

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

## Usage Guide

- Create a note: Click the floating + button.
- Add text: Type in the editor; click Save to persist.
- Add a photo: Click the image button and choose a file. Images are stored inline as data URLs.
- Pin a note: Swipe right on mobile or click the pin icon in the editor.
- Trash a note: Swipe left on mobile or use the trash action from a card.
- Restore/Delete Forever: In the Trash view, restore or permanently delete.
- Search: Use the search bar in the header to filter by title/content.
- Light/Dark theme: Toggle from the header; your choice is remembered.

Vault and Hidden Notes
- Click the Lock/Vault button in the header to set a 4-digit PIN (first time) or unlock (subsequent sessions).
- When unlocked, you can toggle a note’s Hidden state in the editor. Hidden notes are only visible when the vault is unlocked.
- The PIN is stored locally in your browser (see Privacy & Security below).

AI Image Enhancement
- With an image attached, enter a prompt (e.g., “add a hat”) and click Enhance.
- Requires a valid GEMINI_API_KEY in .env and an active internet connection.
- The Google Gemini API may return both an edited image and text suggestions, which are appended to your note.

First-run Tips
- A brief tutorial modal appears for first-time users. Dismiss to continue; it won’t show again on this device.


## Data Storage

- Notes: Stored in localStorage under the key notes
- Vault PIN: Stored in localStorage under the key vaultPin
- Tutorial state: Stored in localStorage under the key tutorialSeen

No server-side storage is used. Clearing browser storage or switching browsers/devices will remove your local notes and PIN.

## Privacy & Security

- All notes and the vault PIN live on-device in localStorage (plaintext). This is convenient for a local-first app, but not suitable for sensitive data in production.
- AI edits send your selected image and prompt to Google’s Gemini API; review Google’s terms and data handling policies before use.
- For stronger protection consider:
  - Encrypting notes and the PIN before storage
  - Using the Web Crypto API
  - Implementing a backend with end-to-end encryption


---
<div align="center">

### Created with ❤️ by Sarshij Karn

[![Website](https://img.shields.io/badge/Website-sarshijkarn.com.np-8a2be2?style=for-the-badge&logo=google-chrome&logoColor=white)](https://sarshijkarn.com.np)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sarshij-karn-1a7766236/)

</div>
