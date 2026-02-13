/**
 * NoteCard Component - Premium Design Overhaul
 * Built by SARSHIJ KARN
 */

import React, { useRef } from 'react';
import { Note } from '../types';
import PinIcon from './icons/PinIcon';
import TrashIcon from './icons/TrashIcon';

interface NoteCardProps {
  note: Note;
  onEdit: () => void;
  onTogglePin: () => void;
  onTrash: () => void;
  onRestore: () => void;
  onDeletePermanent: () => void;
}

const useSwipe = (onSwipeLeft: () => void, onSwipeRight: () => void) => {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const elementRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    if (elementRef.current) {
      const diff = touchEndX.current - touchStartX.current;
      // Visually feedback swipe with tilt and translate
      elementRef.current.style.transform = `translateX(${diff * 0.5}px) rotate(${diff * 0.02}deg)`;
      elementRef.current.style.opacity = `${1 - Math.abs(diff) / 500}`;
    }
  };

  const handleTouchEnd = () => {
    const diff = touchEndX.current - touchStartX.current;
    if (Math.abs(diff) > 100) {
      if (diff > 0) onSwipeRight();
      else onSwipeLeft();
    }
    if (elementRef.current) {
      elementRef.current.style.transform = 'none';
      elementRef.current.style.opacity = '1';
    }
  };

  return { ref: elementRef, onTouchStart: handleTouchStart, onTouchMove: handleTouchMove, onTouchEnd: handleTouchEnd };
};

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onTogglePin, onTrash, onRestore, onDeletePermanent }) => {
  const isTrashed = note.status === 'trashed';
  const swipeHandlers = useSwipe(
    () => !isTrashed && onTrash(),
    () => !isTrashed && onTogglePin()
  );

  return (
    <div 
      ref={swipeHandlers.ref}
      {...(!isTrashed && swipeHandlers)}
      className="bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border border-border dark:border-dark-border rounded-2xl p-4 sm:p-5 relative transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 cursor-pointer overflow-hidden group animate-scale-in"
      style={{ borderLeft: `6px solid ${note.color || '#6366f1'}` }}
    >
      {/* Glossy Overlay effect */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 bg-gradient-to-br from-white/20 to-transparent pointer-events-none group-hover:opacity-100" />

      {/* Action Buttons - Hidden by default, show on hover */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        {!isTrashed && (
          <button 
            onClick={(e) => { e.stopPropagation(); onTogglePin(); }}
            className={`p-2 rounded-xl bg-white/70 dark:bg-dark-surface/70 backdrop-blur-md border border-border dark:border-dark-border hover:scale-110 transition-transform ${note.isPinned ? 'text-accent ring-2 ring-accent/30' : 'text-on-surface-variant'}`}
          >
            <PinIcon className="w-4 h-4" />
          </button>
        )}
        <button 
          onClick={(e) => { e.stopPropagation(); isTrashed ? onDeletePermanent() : onTrash(); }}
          className="p-2 rounded-xl bg-white/70 dark:bg-dark-surface/70 backdrop-blur-md border border-border dark:border-dark-border hover:bg-danger/10 hover:text-danger hover:border-danger/30 transition-all hover:scale-110"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>

      <div onClick={!isTrashed ? onEdit : undefined} className="space-y-3 sm:space-y-4 relative z-0">
        {/* Title and Date Line */}
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-lg sm:text-xl font-extrabold text-on-surface dark:text-dark-on-surface leading-tight tracking-tight line-clamp-2">
            {note.title || 'Untitled Note'}
          </h3>
        </div>

        {/* Content Preview */}
        {note.content && (
          <p className="text-xs sm:text-sm text-on-surface-variant dark:text-dark-on-surface-variant font-medium leading-relaxed line-clamp-3 sm:line-clamp-4">
            {note.content}
          </p>
        )}

        {/* Image Grid Preview (Mini) */}
        {note.images && note.images.length > 0 && (
          <div className="flex gap-2 overflow-hidden rounded-xl pt-1">
            {note.images.slice(0, 3).map((img, idx) => (
              <div key={idx} className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                <img src={img} alt="" className="w-full h-full object-cover rounded-lg border border-border/50" />
                {idx === 2 && note.images!.length > 3 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-[8px] sm:text-[10px] font-black text-white rounded-lg">
                    +{note.images!.length - 3}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Footer: Tags & Date */}
        <div className="pt-3 sm:pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 dark:border-dark-border/50">
          <div className="flex flex-wrap gap-1">
            {note.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="px-1.5 sm:px-2 py-0.5 rounded-lg bg-primary/10 text-primary text-[8px] sm:text-[10px] font-black uppercase tracking-widest border border-primary/20">
                {tag}
              </span>
            ))}
            {note.tags && note.tags.length > 2 && (
              <span className="text-[8px] sm:text-[10px] font-bold text-on-surface-variant/60">+{note.tags.length - 2}</span>
            )}
          </div>
          
          <span className="text-[8px] sm:text-[10px] font-bold text-on-surface-variant/50 dark:text-dark-on-surface-variant/50 uppercase tracking-widest ml-auto">
            {new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
        </div>

        {/* Trashed Mode Footer */}
        {isTrashed && (
          <div className="pt-2 flex gap-3 border-t border-border/20 mt-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onRestore(); }}
              className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-success hover:underline"
            >
              Restore
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDeletePermanent(); }}
              className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-danger hover:underline"
            >
              Erase
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(NoteCard);