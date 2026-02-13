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
  onShowTutorial: () => void;
}

const Header: React.FC<HeaderProps> = ({ view, onSetView, onSearch, onShowTutorial }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchValue(val);
    onSearch(val);
  };

  return (
    <header className="sticky top-0 z-[80] transition-all duration-300">
      <div className="mx-2 sm:mx-4 mt-2 sm:mt-4 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl sm:rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 bg-white/70 dark:bg-dark-surface/70 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-glass">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-300">
            <span className="text-white text-xl sm:text-2xl font-black">S</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">
            SmartVault
          </h1>
        </div>

        {/* Search Bar - Center */}
        <div className="w-full max-w-lg relative group order-last md:order-none">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant/40 group-focus-within:text-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Find your notes, tags, or ideas..."
            value={searchValue}
            onChange={handleSearchChange}
            className="w-full bg-white/50 dark:bg-black/20 border-border dark:border-dark-border border-2 rounded-xl sm:rounded-2xl py-2.5 sm:py-3 pl-12 pr-4 text-sm sm:text-base text-on-surface dark:text-dark-on-surface 
                       focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300 placeholder:text-on-surface-variant/40"
          />
        </div>

        {/* Desktop Navigation & Actions */}
        <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 w-full md:w-auto">
          <nav className="flex bg-white/30 dark:bg-black/20 p-1 rounded-xl sm:rounded-2xl border border-white/20 flex-1 md:flex-none">
            <button
              onClick={() => onSetView('notes')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold transition-all duration-300 ${
                view === 'notes' 
                ? 'bg-white dark:bg-dark-background shadow-md text-primary scale-105' 
                : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <NoteIcon className="w-4 h-4 sm:w-5 sm:h-5 text-current" />
              <span className="text-xs sm:text-sm">Notes</span>
            </button>
            <button
              onClick={() => onSetView('trash')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold transition-all duration-300 ${
                view === 'trash' 
                ? 'bg-white dark:bg-dark-background shadow-md text-danger scale-105' 
                : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <TrashIcon className="w-4 h-4 sm:w-5 sm:h-5 text-current" />
              <span className="text-xs sm:text-sm">Trash</span>
            </button>
          </nav>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={onShowTutorial}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/30 dark:bg-black/20 hover:bg-primary/10 hover:text-primary transition-all group scale-90 sm:scale-100"
              title="Quick Start Guide"
            >
              <svg className="w-5 h-5 transition-transform group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default React.memo(Header);
