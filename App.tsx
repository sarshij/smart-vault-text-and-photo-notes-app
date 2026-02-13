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
import LockOpenIcon from './components/icons/LockOpenIcon';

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
  
  const handleExport = () => {
    try {
      const exportData = {
        notes,
        exportDate: new Date().toISOString(),
        version: "1.0.0"
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `smartvault-backup-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
    } catch (err) {
      setError("Export failed. Please try again.");
    }
  };

  const handlePinSuccess = (newPin?: string) => {
    if (newPin) { setVaultPin(newPin); localStorage.setItem('vaultPin', newPin); }
    setIsVaultUnlocked(true);
    setIsPinModalOpen(false);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background dark:bg-dark-background text-on-surface dark:text-dark-on-surface">
        <Header 
          view={view} 
          onSetView={setView} 
          onSearch={setSearchQuery} 
          onShowTutorial={() => setShowTutorial(true)} 
        />

        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-10 max-w-7xl">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 sm:mb-12 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {view === 'notes' ? (isVaultUnlocked ? 'Secret Vault' : 'General Notes') : 'Recycle Bin'}
              </h2>
              <p className="text-on-surface-variant dark:text-dark-on-surface-variant font-bold uppercase tracking-widest text-[10px] sm:text-xs opacity-60 italic">
                {searchQuery ? `Searching for "${searchQuery}"` : (view === 'notes' ? 'Your personal knowledge vault' : 'Recently deleted memories')}
              </p>
            </div>
            
            <div className="flex flex-row items-center gap-2 sm:gap-4 w-full md:w-auto">
              <button 
                onClick={handleExport}
                className="flex-1 md:flex-none glass-effect px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary/10 transition-all border border-border dark:border-dark-border"
                title="Backup notes to JSON"
              >
                Export
              </button>
              
              <button 
                onClick={handleVaultClick}
                className={`flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all duration-500 shadow-lg ${
                  isVaultUnlocked 
                  ? 'bg-purple-600 text-white shadow-purple-500/30' 
                  : 'bg-white/70 dark:bg-dark-surface/70 backdrop-blur-md border border-border dark:border-dark-border text-on-surface dark:text-dark-on-surface hover:bg-primary/10'
                }`}
              >
                <div className={`p-1 hidden sm:block ${isVaultUnlocked ? 'animate-pulse' : ''}`}>
                  {isVaultUnlocked ? <LockOpenIcon className="w-4 h-4" /> : <LockIcon className="w-4 h-4" />}
                </div>
                {isVaultUnlocked ? 'Lock Vault' : 'Unlock Vault'}
              </button>
            </div>
          </div>

          {error && (
            <div className="fixed top-6 right-6 p-4 rounded-2xl shadow-2xl bg-red-50 dark:bg-red-900/80 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-100 flex items-center gap-3 animate-slide-right z-[200]">
              <span className="font-black text-xl">⚠️</span>
              <p className="font-bold">{error}</p>
              <button onClick={() => setError('')} className="ml-4 opacity-40 hover:opacity-100">×</button>
            </div>
          )}

          {view === 'notes' && !searchQuery && <Statistics stats={statistics} />}

          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 animate-slide-up">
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
            <div className="flex flex-col items-center justify-center py-20 sm:py-32 md:py-48 text-center animate-fade-in relative overflow-hidden">
              {/* Large Background Decoration for Empty State */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
              
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/50 dark:bg-dark-surface/50 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center mb-8 text-6xl shadow-glass border border-white/20 animate-float">
                {searchQuery ? '🔍' : (view === 'trash' ? '♻️' : '✍️')}
              </div>
              
              <h3 className="text-2xl sm:text-4xl font-black text-on-surface dark:text-dark-on-surface tracking-tight mb-4">
                {searchQuery ? 'Nothing found in the void' : (view === 'trash' ? 'The archive is clean' : 'Start your story today')}
              </h3>
              
              <p className="text-on-surface-variant dark:text-dark-on-surface-variant font-bold max-w-sm mx-auto text-lg sm:text-xl leading-relaxed">
                {searchQuery ? 'Try searching for something else or clear the filter.' : (view === 'trash' ? 'Your deleted notes will appear here temporarily.' : 'Tap the floating "+" button to capture your thoughts!')}
              </p>

              {/* Large Screen Hint Arrow */}
              {!searchQuery && view === 'notes' && (
                <div className="hidden lg:flex absolute bottom-0 right-12 flex-col items-center animate-bounce text-primary/40 pointer-events-none">
                  <span className="text-sm font-black uppercase tracking-[0.3em] mb-4 rotate-12">Capture here</span>
                  <svg className="w-12 h-12 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Improved FAB - Create Note Button */}
        <button
          onClick={() => { setEditingNote(null); setIsEditorOpen(true); }}
          className={`fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-[100] flex items-center group
                     bg-gradient-to-br from-primary to-primary-dark text-white rounded-full 
                     shadow-[0_8px_32px_rgba(99,102,241,0.4)] transition-all duration-500 
                     hover:shadow-[0_12px_48px_rgba(99,102,241,0.6)] hover:scale-110 active:scale-95
                     p-4 sm:p-5 ${filteredNotes.length === 0 ? 'animate-pulse ring-4 ring-primary/30 ring-offset-4 dark:ring-offset-dark-background shadow-[0_0_40px_rgba(99,102,241,0.6)]' : ''}`}
          aria-label="Create new note"
        >
          <div className="flex items-center">
            <div className={`transition-transform duration-500 flex items-center justify-center ${filteredNotes.length === 0 ? 'scale-110' : 'group-hover:rotate-90'}`}>
              <PlusIcon />
            </div>
            <span className={`${filteredNotes.length === 0 ? 'max-w-xs ml-3' : 'max-w-0 group-hover:max-w-xs group-hover:ml-3'} overflow-hidden transition-all duration-700 whitespace-nowrap font-black uppercase tracking-widest text-xs sm:text-sm`}>
              Create {filteredNotes.length === 0 && <span className="hidden sm:inline">First</span>} Note
            </span>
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

        {showTutorial && (
          <TutorialModal onClose={() => { localStorage.setItem('tutorialSeen', 'true'); setShowTutorial(false); }} />
        )}
      </div>
    </ErrorBoundary>
  );
};

export default App;
