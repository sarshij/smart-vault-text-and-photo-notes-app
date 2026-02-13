/**
 * SmartVault Notes - Main App Component
 * Premium UI/UX Redesign
 * Built by SARSHIJ KARN
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Note, View, NoteStatistics } from './types';
import { getStorageUsage } from './utils/utils';
import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import Statistics from './components/Statistics';
import ErrorBoundary from './components/ErrorBoundary';
import PlusIcon from './components/icons/PlusIcon';
import PinLockModal from './PinLockModal';
import TutorialModal from './TutorialModal';
import LockIcon from './components/icons/LockIcon';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const savedNotes = localStorage.getItem('notes');
      return savedNotes ? JSON.parse(savedNotes) : [];
    } catch (error) {
      console.error("Storage parse error", error);
      return [];
    }
  });

  const [view, setView] = useState<View>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [error, setError] = useState<string>('');
  const [vaultPin, setVaultPin] = useState<string | null>(() => localStorage.getItem('vaultPin'));
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(() => !localStorage.getItem('tutorialSeen'));

  useEffect(() => {
    try {
      localStorage.setItem('notes', JSON.stringify(notes));
    } catch (err) {
      setError("Storage full! Unable to save changes.");
    }
  }, [notes]);

  const handleSaveNote = (noteData: Omit<Note, 'createdAt' | 'updatedAt' | 'status'>) => {
    const now = new Date().toISOString();
    const existingIndex = notes.findIndex(n => n.id === noteData.id);
    if (existingIndex > -1) {
      const updated = [...notes];
      updated[existingIndex] = { ...notes[existingIndex], ...noteData, updatedAt: now };
      setNotes(updated);
    } else {
      const newNote: Note = { ...noteData, status: 'active', createdAt: now, updatedAt: now };
      setNotes([newNote, ...notes]);
    }
  };

  const filteredNotes = useMemo(() => {
    let result = view === 'trash' 
      ? notes.filter(n => n.status === 'trashed')
      : notes.filter(n => n.status === 'active' && (isVaultUnlocked || !n.isHidden));

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.content.toLowerCase().includes(q) || 
        n.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    if (view === 'notes') {
      result.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
    }

    return result;
  }, [notes, view, searchQuery, isVaultUnlocked]);

  const statistics: NoteStatistics = useMemo(() => {
    const active = notes.filter(n => n.status === 'active');
    return {
      totalNotes: active.length,
      pinnedNotes: active.filter(n => n.isPinned).length,
      hiddenNotes: active.filter(n => n.isHidden).length,
      trashedNotes: notes.filter(n => n.status === 'trashed').length,
      storageUsed: getStorageUsage(),
    };
  }, [notes]);

  const handleVaultClick = () => isVaultUnlocked ? setIsVaultUnlocked(false) : setIsPinModalOpen(true);
  const handlePinSuccess = (newPin?: string) => {
    if (newPin) { setVaultPin(newPin); localStorage.setItem('vaultPin', newPin); }
    setIsVaultUnlocked(true);
    setIsPinModalOpen(false);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        <Header view={view} onSetView={setView} onSearch={setSearchQuery} />

        <main className="container mx-auto px-6 py-10 max-w-7xl">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-4xl font-black tracking-tight text-on-surface dark:text-dark-on-surface">
                {view === 'notes' ? (isVaultUnlocked ? 'Secret Vault' : 'General Notes') : 'Recycle Bin'}
              </h2>
              <p className="text-on-surface-variant font-bold uppercase tracking-widest text-xs opacity-60 italic">
                {searchQuery ? `Searching for "${searchQuery}"` : (view === 'notes' ? 'Your personal knowledge vault' : 'Recently deleted memories')}
              </p>
            </div>
            
            <button 
              onClick={handleVaultClick}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-sm transition-all duration-500 shadow-lg ${
                isVaultUnlocked 
                ? 'bg-purple-600 text-white shadow-purple-500/30' 
                : 'glass hover:bg-primary/10 text-on-surface'
              }`}
            >
              <div className={`p-1.5 rounded-lg bg-white/20 ${isVaultUnlocked ? 'animate-pulse' : ''}`}>
                <LockIcon className="w-4 h-4" />
              </div>
              {isVaultUnlocked ? 'Lock Vault' : 'Unlock Vault'}
            </button>
          </div>

          {error && (
            <div className="message message-error mb-8 shadow-2xl relative">
              <span className="font-black text-xl">⚠️</span>
              <p className="font-bold">{error}</p>
              <button onClick={() => setError('')} className="ml-4 opacity-40 hover:opacity-100">×</button>
            </div>
          )}

          {view === 'notes' && !searchQuery && <Statistics stats={statistics} />}

          {filteredNotes.length > 0 ? (
            <div className="notes-grid animate-slide-up">
              {filteredNotes.map(note => (
                <NoteCard
                  key={note.id} note={note}
                  onEdit={() => { setEditingNote(note); setIsEditorOpen(true); }}
                  onTogglePin={() => setNotes(notes.map(n => n.id === note.id ? { ...n, isPinned: !n.isPinned } : n))}
                  onTrash={() => setNotes(notes.map(n => n.id === note.id ? { ...n, status: 'trashed', isPinned: false } : n))}
                  onRestore={() => setNotes(notes.map(n => n.id === note.id ? { ...n, status: 'active' } : n))}
                  onDeletePermanent={() => { if(confirm('Erase forever?')) setNotes(notes.filter(n => n.id !== note.id)); }}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in opacity-40">
              <div className="w-24 h-24 bg-border dark:bg-dark-border rounded-full flex items-center justify-center mb-6 text-4xl">📭</div>
              <p className="text-xl font-black italic">
                {searchQuery ? 'Nothing found in the void...' : (view === 'trash' ? 'The archive is clean.' : 'Start your story today.')}
              </p>
            </div>
          )}
        </main>

        <button
          onClick={() => { setEditingNote(null); setIsEditorOpen(true); }}
          className="fab group"
          aria-label="Create new story"
        >
          <div className="group-hover:rotate-90 transition-transform duration-500">
            <PlusIcon />
          </div>
        </button>

        {isEditorOpen && (
          <NoteEditor 
            noteToEdit={editingNote} onSave={handleSaveNote} 
            onClose={() => setIsEditorOpen(false)} isVaultUnlocked={isVaultUnlocked}
          />
        )}

        {isPinModalOpen && (
          <PinLockModal 
            mode={vaultPin ? 'unlock' : 'setup'} currentPin={vaultPin}
            onClose={() => setIsPinModalOpen(false)} onSuccess={handlePinSuccess}
          />
        )}

        {showTutorial && <TutorialModal onClose={() => { localStorage.setItem('tutorialSeen', 'true'); setShowTutorial(false); }} />}
      </div>
    </ErrorBoundary>
  );
};

export default App;
