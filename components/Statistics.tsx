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
    { label: 'Storage Usage', value: `${stats.storageUsed}KB`, icon: null, color: 'text-success bg-success/10' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 mt-6 px-4">
      {cards.map((card, i) => (
        <div key={i} className="stat-card group animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
          <div className={`p-2.5 rounded-xl w-fit mb-4 transition-transform group-hover:rotate-12 duration-500 ${card.color}`}>
            {card.icon ? React.cloneElement(card.icon as React.ReactElement, { className: 'w-6 h-6' }) : (
              <span className="font-black">KB</span>
            )}
          </div>
          <p className="stat-value text-on-surface dark:text-dark-on-surface">{card.value}</p>
          <p className="stat-label text-on-surface-variant/70 italic lowercase leading-none">{card.label}</p>
        </div>
      ))}
    </div>
  );
};

export default React.memo(Statistics);
