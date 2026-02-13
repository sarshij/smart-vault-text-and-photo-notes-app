/**
 * Statistics Component - Premium Dashboard
 * Built by SARSHIJ KARN
 */

import React from 'react';
import { NoteStatistics } from '../types';
import NoteIcon from './icons/NoteIcon';
import PinIcon from './icons/PinIcon';
import EyeIcon from './icons/EyeIcon';
import TrashIcon from './icons/TrashIcon';

interface StatisticsProps {
  stats: NoteStatistics;
}

const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  const cards = [
    { label: 'Total Stories', value: stats.totalNotes, icon: <NoteIcon />, color: 'text-primary bg-primary/10' },
    { label: 'High Priority', value: stats.pinnedNotes, icon: <PinIcon />, color: 'text-accent bg-accent/10' },
    { label: 'Vault Hidden', value: stats.hiddenNotes, icon: <EyeIcon />, color: 'text-purple-500 bg-purple-500/10' },
    { label: 'Archived', value: stats.trashedNotes, icon: <TrashIcon />, color: 'text-danger bg-danger/10' },
    { label: 'Storage', value: `${stats.storageUsed}KB`, icon: null, color: 'text-success bg-success/10' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8 sm:mb-12 mt-4">
      {cards.map((card, i) => (
        <div 
          key={i} 
          className="bg-white/70 dark:bg-dark-surface/70 backdrop-blur-md border border-border dark:border-dark-border p-4 sm:p-5 rounded-3xl transition-all duration-500 hover:scale-[1.03] hover:shadow-xl animate-slide-up relative overflow-hidden group shadow-card"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className={`p-2.5 rounded-xl w-fit mb-3 sm:mb-4 transition-transform group-hover:rotate-12 duration-500 ${card.color}`}>
            {card.icon ? React.cloneElement(card.icon as React.ReactElement, { className: 'w-5 h-5 sm:w-6 sm:h-6' }) : (
              <span className="font-black text-xs sm:text-sm">KB</span>
            )}
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface dark:text-dark-on-surface">{card.value}</p>
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-on-surface-variant/70 italic leading-none mt-1">{card.label}</p>
          
          {/* Subtle background icon for premium feel */}
          <div className="absolute -right-2 -bottom-2 opacity-5 scale-150 rotate-12 transition-transform group-hover:scale-[2]">
             {card.icon ? card.icon : <span className="font-black text-4xl">KB</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(Statistics);
