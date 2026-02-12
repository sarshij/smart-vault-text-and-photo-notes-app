import React from 'react';
import { View } from '../types';
import ThemeToggle from '../ThemeToggle';
import NoteIcon from '../NoteIcon';
import TrashIcon from './icons/TrashIcon';

interface HeaderProps {
    view: View;
    onSetView: (view: View) => void;
    onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ view, onSetView, onSearch }) => {
    return (
        <header className="bg-surface dark:bg-dark-surface p-4 shadow-md sticky top-0 z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-primary">SmartVault Notes</h1>
            </div>

            <div className="flex-1 max-w-md mx-4">
                <input
                    type="search"
                    placeholder="Search notes..."
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full px-4 py-2 rounded-full bg-background dark:bg-dark-background border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div className="flex items-center gap-4">
                <nav className="flex items-center gap-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <button 
                        onClick={() => onSetView('notes')}
                        className={`p-2 rounded-full transition-colors ${view === 'notes' ? 'bg-primary text-white' : 'hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                        aria-label="View notes"
                    >
                        <NoteIcon />
                    </button>
                    <button 
                        onClick={() => onSetView('trash')}
                        className={`p-2 rounded-full transition-colors ${view === 'trash' ? 'bg-primary text-white' : 'hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                        aria-label="View trash"
                    >
                        <TrashIcon />
                    </button>
                </nav>
                <ThemeToggle />
            </div>
        </header>
    );
};

export default Header;
