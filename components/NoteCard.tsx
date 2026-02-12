import React, { useRef, useState, useEffect } from 'react';
import { Note } from '../types';
import PinIcon from '../PinIcon';
import TrashIcon from './icons/TrashIcon';

interface NoteCardProps {
  note: Note;
  onEdit: () => void;
  onTogglePin: () => void;
  onTrash: () => void;
  onRestore: () => void;
  onDeletePermanent: () => void;
}

// A simple hook for swipe gestures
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
            elementRef.current.style.transform = `translateX(${diff}px)`;
        }
    };

    const handleTouchEnd = () => {
        const diff = touchEndX.current - touchStartX.current;
        if (Math.abs(diff) > 80) { // Swipe threshold
            if (diff > 0) {
                onSwipeRight();
            } else {
                onSwipeLeft();
            }
        }
        if (elementRef.current) {
            elementRef.current.style.transform = 'translateX(0)';
        }
        touchStartX.current = 0;
        touchEndX.current = 0;
    };

    return { ref: elementRef, onTouchStart: handleTouchStart, onTouchMove: handleTouchMove, onTouchEnd: handleTouchEnd };
};


const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onTogglePin, onTrash, onRestore, onDeletePermanent }) => {
  const isTrashed = note.status === 'trashed';
  
  const swipeHandlers = useSwipe(
    () => !isTrashed && onTrash(), // onSwipeLeft
    () => !isTrashed && onTogglePin() // onSwipeRight
  );

  return (
    <div 
        ref={swipeHandlers.ref}
        {...(!isTrashed && swipeHandlers)}
        className="bg-surface dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer animate-scale-in"
    >
        <div className="p-4 flex-grow" onClick={!isTrashed ? onEdit : undefined}>
            {note.title && <h3 className="font-bold text-on-surface dark:text-dark-on-surface mb-2 flex justify-between items-center">
                {note.title}
                {note.isPinned && <PinIcon className="text-primary" />}
            </h3>}
            <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant whitespace-pre-wrap">
                {note.content.substring(0, 200)}{note.content.length > 200 ? '...' : ''}
            </p>
        </div>
        <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-600 flex justify-between items-center">
            <p className="text-xs text-on-surface-variant dark:text-dark-on-surface-variant">
                {new Date(note.updatedAt).toLocaleDateString()}
            </p>
            {isTrashed && (
                <div className="flex gap-2">
                    <button onClick={onRestore} className="text-xs font-medium text-secondary hover:underline">Restore</button>
                    <button onClick={onDeletePermanent} className="text-xs font-medium text-red-500 hover:underline">Delete Forever</button>
                </div>
            )}
        </div>
    </div>
  );
};

export default React.memo(NoteCard);