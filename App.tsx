import React, { useState, useEffect, useMemo } from 'react';
import { Note, View } from './types';
import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import PlusIcon from './components/icons/PlusIcon';
import PinLockModal from './PinLockModal';
import TutorialModal from './TutorialModal';
import LockIcon from './LockIcon';

const App: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>(() => {
        try {
            const savedNotes = localStorage.getItem('notes');
            return savedNotes ? JSON.parse(savedNotes) : [];
        } catch (error) {
            console.error("Could not parse notes from localStorage", error);
            return [];
        }
    });
    const [view, setView] = useState<View>('notes');
    const [searchQuery, setSearchQuery] = useState('');
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [isEditorOpen, setIsEditorOpen] = useState(false);

    // Vault state
    const [vaultPin, setVaultPin] = useState<string | null>(() => localStorage.getItem('vaultPin'));
    const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
    const [isPinModalOpen, setIsPinModalOpen] = useState(false);

    // Tutorial state
    const [showTutorial, setShowTutorial] = useState(() => !localStorage.getItem('tutorialSeen'));

    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    const handleSaveNote = (noteData: Omit<Note, 'createdAt' | 'updatedAt' | 'status'>) => {
        const now = new Date().toISOString();
        const existingNoteIndex = notes.findIndex(n => n.id === noteData.id);

        if (existingNoteIndex > -1) {
            const updatedNotes = [...notes];
            updatedNotes[existingNoteIndex] = {
                ...notes[existingNoteIndex],
                ...noteData,
                updatedAt: now,
            };
            setNotes(updatedNotes);
        } else {
            const newNote: Note = {
                ...noteData,
                status: 'active',
                createdAt: now,
                updatedAt: now,
            };
            setNotes(prevNotes => [newNote, ...prevNotes]);
        }
    };

    const handleTogglePin = (id: string) => {
        setNotes(notes.map(note => note.id === id ? { ...note, isPinned: !note.isPinned, updatedAt: new Date().toISOString() } : note));
    };
    
    const handleTrashNote = (id: string) => {
        setNotes(notes.map(note => note.id === id ? { ...note, status: 'trashed', isPinned: false, updatedAt: new Date().toISOString() } : note));
    };
    
    const handleRestoreNote = (id: string) => {
        setNotes(notes.map(note => note.id === id ? { ...note, status: 'active', updatedAt: new Date().toISOString() } : note));
    };

    const handleDeletePermanent = (id: string) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    const openEditor = (note: Note | null = null) => {
        setEditingNote(note);
        setIsEditorOpen(true);
    };

    const filteredNotes = useMemo(() => {
        let notesToDisplay: Note[];

        if (view === 'trash') {
            notesToDisplay = notes.filter(note => note.status === 'trashed');
        } else {
            notesToDisplay = notes.filter(note => note.status === 'active' && (isVaultUnlocked || !note.isHidden));
        }

        if (searchQuery) {
            notesToDisplay = notesToDisplay.filter(note => 
                note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                note.content.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Pinned notes first, then by date
        if (view === 'notes') {
            notesToDisplay.sort((a, b) => {
                if (a.isPinned && !b.isPinned) return -1;
                if (!a.isPinned && b.isPinned) return 1;
                return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
            });
        }

        return notesToDisplay;
    }, [notes, view, searchQuery, isVaultUnlocked]);

    // Vault handlers
    const handleVaultClick = () => {
        if (isVaultUnlocked) {
            setIsVaultUnlocked(false); // Lock the vault
        } else {
            setIsPinModalOpen(true); // Open modal to setup or unlock
        }
    };

    const handlePinSuccess = (newPin?: string) => {
        if (newPin) {
            setVaultPin(newPin);
            localStorage.setItem('vaultPin', newPin);
        }
        setIsVaultUnlocked(true);
        setIsPinModalOpen(false);
    };
    
    const handleTutorialClose = () => {
        localStorage.setItem('tutorialSeen', 'true');
        setShowTutorial(false);
    }

    return (
        <div className="bg-background dark:bg-dark-background text-on-surface dark:text-dark-on-surface min-h-screen font-sans">
            <Header view={view} onSetView={setView} onSearch={setSearchQuery} />
            
            <main className="container mx-auto p-4 pt-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">{view === 'notes' ? (isVaultUnlocked ? 'All Notes (Vault Unlocked)' : 'My Notes') : 'Trash'}</h2>
                     <button 
                        onClick={handleVaultClick}
                        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                        <LockIcon />
                        {isVaultUnlocked ? 'Vault Unlocked' : 'Unlock Vault'}
                    </button>
                </div>
                
                {filteredNotes.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredNotes.map(note => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onEdit={() => openEditor(note)}
                                onTogglePin={() => handleTogglePin(note.id)}
                                onTrash={() => handleTrashNote(note.id)}
                                onRestore={() => handleRestoreNote(note.id)}
                                onDeletePermanent={() => handleDeletePermanent(note.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-on-surface-variant dark:text-dark-on-surface-variant">
                            {view === 'trash' ? 'Trash is empty.' : 'No notes yet. Tap the "+" to create one!'}
                        </p>
                    </div>
                )}
            </main>

            <button
                onClick={() => openEditor()}
                className="fixed bottom-8 right-8 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-transform transform hover:scale-110"
                aria-label="Create new note"
            >
                <PlusIcon />
            </button>

            {isEditorOpen && (
                <NoteEditor 
                    noteToEdit={editingNote} 
                    onSave={handleSaveNote} 
                    onClose={() => setIsEditorOpen(false)}
                    isVaultUnlocked={isVaultUnlocked}
                />
            )}

            {isPinModalOpen && (
                <PinLockModal 
                    mode={vaultPin ? 'unlock' : 'setup'}
                    currentPin={vaultPin}
                    onClose={() => setIsPinModalOpen(false)}
                    onSuccess={handlePinSuccess}
                />
            )}
            
            {showTutorial && <TutorialModal onClose={handleTutorialClose} />}
        </div>
    );
};

export default App;
