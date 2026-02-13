/**
 * Header Component - Premium Redesign
 * Search and Navigation
 * Built by SARSHIJ KARN
 */

import React, { useState } from 'react';
import { View } from '../types';
import ThemeToggle from '../ThemeToggle';
import NoteIcon from './icons/NoteIcon';
import TrashIcon from './icons/TrashIcon';

interface HeaderProps {
  view: View;
  onSetView: (view: View) => void;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ view, onSetView, onSearch }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearch(val);
  };

  return (
    <header className="sticky top-0 z-[80] transition-all duration-300">
      <div className="glass mx-4 mt-4 px-6 py-4 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="text-white text-2xl font-black">S</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">
            SmartVault
          </h1>
        </div>

        {/* Search Bar - Center */}
        <div className="w-full max-w-lg relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant/50 group-focus-within:text-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Find your notes, tags, or ideas..."
            value={searchValue}
            onChange={handleSearchChange}
            className="w-full bg-white/40 dark:bg-black/20 border-border dark:border-dark-border border-2 rounded-2xl py-3 pl-12 pr-4 text-on-surface dark:text-dark-on-surface 
                       focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300 placeholder:text-on-surface-variant/40"
          />
        </div>

        {/* Desktop Navigation & Actions */}
        <div className="flex items-center gap-4">
          <nav className="flex bg-white/30 dark:bg-black/20 p-1.5 rounded-2xl border border-white/20">
            <button
              onClick={() => onSetView('notes')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                view === 'notes' 
                ? 'bg-white dark:bg-dark-surface shadow-md text-primary scale-105' 
                : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-label="View active notes"
            >
              <NoteIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Active</span>
            </button>
            <button
              onClick={() => onSetView('trash')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                view === 'trash' 
                ? 'bg-white dark:bg-dark-surface shadow-md text-danger scale-105' 
                : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-label="View trashed notes"
            >
              <TrashIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Trash</span>
            </button>
          </nav>
          
          <div className="h-10 w-[2px] bg-border dark:bg-dark-border mx-1"></div>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default React.memo(Header);
