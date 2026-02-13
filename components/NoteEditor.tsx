/**
 * NoteEditor Component - Premium Redesign
 * Built by SARSHIJ KARN
 */

import React, { useState, useEffect, useRef } from 'react';
import { Note } from '../types';
import { editImageWithNanoBanana, EditImageResult, isAiAvailable } from '../services/geminiService';
import { isValidImageFile, isValidImageSize, generateId } from '../utils/utils';
import Spinner from './Spinner';
import MagicWandIcon from './icons/MagicWandIcon';
import ImageIcon from './icons/ImageIcon';
import PinIcon from './icons/PinIcon';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';
import TagIcon from './icons/TagIcon';
import PaletteIcon from './icons/PaletteIcon';
import LockIcon from './icons/LockIcon';

interface NoteEditorProps {
  noteToEdit: Note | null;
  onSave: (note: Omit<Note, 'createdAt' | 'updatedAt' | 'status'>) => void;
  onClose: () => void;
  isVaultUnlocked: boolean;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ noteToEdit, onSave, onClose, isVaultUnlocked }) => {
  const [id] = useState(noteToEdit?.id || '');
  const [title, setTitle] = useState(noteToEdit?.title || '');
  const [content, setContent] = useState(noteToEdit?.content || '');
  const [isPinned, setIsPinned] = useState(noteToEdit?.isPinned || false);
  const [isHidden, setIsHidden] = useState(noteToEdit?.isHidden || false);
  const [tags, setTags] = useState<string[]>(noteToEdit?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [color, setColor] = useState<string>(noteToEdit?.color || '#6366f1');
  const [images, setImages] = useState<string[]>(noteToEdit?.images || []);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [error, setError] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const colors = [
    '#6366f1', '#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#f472b6', 
    '#8b5cf6', '#14b8a6', '#f97316', '#78350f', '#475569', '#ffffff'
  ];

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      setError('Please provide a title or content for your note.');
      return;
    }
    onSave({ id: id || generateId(), title, content, isPinned, isHidden, tags, color, images });
    onClose();
  };

  const handleAddTag = () => {
    const trimmed = tagInput.trim().toLowerCase();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files) as File[];
    let processed = 0;
    const newImages: string[] = [];

    for (const file of fileArray) {
      if (!isValidImageFile(file)) {
        setError(`Format error: ${file.name}. Use JPG, PNG, GIF, or WebP.`);
        return;
      }
      if (!isValidImageSize(file)) {
        setError(`Size error: ${file.name} exceeds 5MB limit.`);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        newImages.push(reader.result as string);
        processed++;
        if (processed === fileArray.length) {
          setImages([...images, ...newImages]);
          setError('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiEnhance = async () => {
    if (!isAiAvailable) {
      setError('AI features are disabled. Set GEMINI_API_KEY in .env to enable.');
      return;
    }
    if (!images.length || !aiPrompt.trim()) {
      setError('Add an image and describe what you want to change first!');
      return;
    }
    
    setIsAiProcessing(true);
    setError('');
    try {
      const lastImg = images[images.length - 1];
      const mimeType = 'image/jpeg'; // Fallback
      const result: EditImageResult = await editImageWithNanoBanana(lastImg.split(',')[1], mimeType, aiPrompt);
      if (result.editedImage) {
        setImages([...images, `data:${result.editedImage.mimeType};base64,${result.editedImage.base64}`]);
        setAiPrompt('');
      }
    } catch (err: any) {
      setError(err.message || 'AI Enhancement failed. Check your API key.');
    } finally {
      setIsAiProcessing(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 backdrop-blur-md bg-black/60 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-dark-surface w-full max-w-4xl h-full sm:h-auto sm:max-h-[90vh] sm:rounded-3xl shadow-2xl animate-scale-in overflow-hidden relative flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Editor Toolbar - Sticky Top */}
        <div className="sticky top-0 z-20 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-xl border-b border-border dark:border-dark-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            <button 
              onClick={() => setIsPinned(!isPinned)} 
              className={`p-2 rounded-xl transition-all ${isPinned ? 'bg-accent/20 text-accent ring-2 ring-accent/30' : 'hover:bg-primary/10'}`}
              title="Pin this Story"
            >
              <PinIcon className="w-5 h-5 text-current" />
            </button>
            {isVaultUnlocked && (
              <button 
                onClick={() => setIsHidden(!isHidden)} 
                className={`p-2 rounded-xl transition-all ${isHidden ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600' : 'hover:bg-primary/10'}`}
                title={isHidden ? "Unhide" : "Hide in Vault"}
              >
                {isHidden ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            )}
            <div className="relative">
              <button 
                onClick={() => setShowColorPicker(!showColorPicker)} 
                className="p-2 rounded-xl hover:bg-primary/10" 
                style={{ color: color === '#ffffff' ? undefined : color }}
                title="Change Color"
              >
                <PaletteIcon className="w-5 h-5 text-current" />
              </button>
              {showColorPicker && (
                <div className="absolute top-full left-0 mt-3 p-3 bg-white dark:bg-dark-surface border border-border dark:border-dark-border rounded-2xl grid grid-cols-6 gap-2 z-30 shadow-2xl animate-scale-in">
                  {colors.map(c => (
                    <button 
                      key={c} 
                      onClick={() => { setColor(c); setShowColorPicker(false); }} 
                      className={`w-6 h-6 rounded-full border border-black/10 transition-transform hover:scale-125 ${color === c ? 'ring-2 ring-primary ring-offset-2' : ''}`} 
                      style={{ backgroundColor: c }} 
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-5 py-2 rounded-xl font-bold text-on-surface-variant hover:bg-primary/10 transition-all text-sm sm:text-base">Discard</button>
            <button 
              onClick={handleSave} 
              className="px-6 sm:px-8 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-black shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all text-sm sm:text-base"
            >
              Save Note
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-10 space-y-6 sm:space-y-8 overflow-y-auto flex-1 custom-scrollbar">
          {error && (
            <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 font-bold text-sm animate-shake text-center">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="Give your story a title..." 
              className="w-full text-3xl sm:text-5xl font-black bg-transparent border-none focus:outline-none placeholder:text-on-surface-variant/20 tracking-tight text-on-surface dark:text-dark-on-surface"
            />

            <textarea 
              value={content} 
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your thoughts..."
              className="w-full h-48 sm:h-64 bg-transparent border-none focus:outline-none resize-none text-lg sm:text-xl font-medium placeholder:text-on-surface-variant/20 leading-relaxed text-on-surface-variant dark:text-dark-on-surface-variant"
            ></textarea>
          </div>

          {/* Tags Section */}
          <div className="space-y-4 pt-4 border-t border-border/50 dark:border-dark-border/50">
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                  {tag}
                  <button onClick={() => setTags(tags.filter(t => t !== tag))} className="p-0.5 hover:bg-primary/20 rounded-full transition-colors flex items-center justify-center">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-grow">
                <TagIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40" />
                <input 
                  type="text" 
                  value={tagInput} 
                  onChange={(e) => setTagInput(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="Add categories (press enter)..."
                  className="w-full bg-white/50 dark:bg-black/10 border-2 border-border dark:border-dark-border px-10 py-3 rounded-xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm sm:text-base outline-none"
                />
              </div>
              <button 
                onClick={handleAddTag} 
                className="px-6 py-3 bg-white dark:bg-dark-surface border border-border dark:border-dark-border rounded-xl font-bold hover:bg-primary/5 transition-all text-sm sm:text-base"
              >
                Add
              </button>
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-4 pt-4 border-t border-border/50 dark:border-dark-border/50">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-on-surface-variant/60">Visual Assets</h4>
              <button 
                onClick={() => fileInputRef.current?.click()} 
                className="px-4 py-2 bg-white dark:bg-dark-surface border border-border dark:border-dark-border rounded-xl font-bold hover:bg-primary/5 transition-all text-sm flex items-center gap-2 shadow-sm"
              >
                <ImageIcon className="w-4 h-4 text-primary" /> Import Images
              </button>
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} multiple accept="image/*" className="hidden" />
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group border border-border dark:border-dark-border shadow-sm">
                    <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <button onClick={() => setImages(images.filter((_, i) => i !== idx))} className="bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors">
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Enhancement */}
          <div className={`mt-8 p-6 sm:p-8 rounded-[2rem] border-2 border-dashed transition-all group ${isAiAvailable ? 'border-primary/30 bg-primary/5' : 'border-border bg-on-surface-variant/5 opacity-60'}`}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <MagicWandIcon className={`w-6 h-6 ${isAiAvailable ? 'text-primary' : 'text-on-surface-variant/40'}`} />
                <div>
                   <h4 className={`text-sm font-black uppercase tracking-widest ${isAiAvailable ? 'text-primary' : 'text-on-surface-variant/40'}`}>
                     AI Magic Enhance
                   </h4>
                   <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-tighter">Gemini Flash 1.5 Powered</p>
                </div>
              </div>
              {!isAiAvailable && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/50 dark:bg-black/20 rounded-full text-[10px] font-black text-on-surface-variant/40 border border-border dark:border-dark-border uppercase group-hover:bg-red-500 group-hover:text-white group-hover:border-red-600 transition-all">
                  <LockIcon className="w-3 h-3" /> API Key Missing
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                value={aiPrompt} 
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={isAiAvailable ? "Describe changes (e.g. 'Add a cyberpunk filter')..." : "Enter API key to unlock..."}
                className="flex-grow bg-white/70 dark:bg-black/20 border-2 border-border dark:border-dark-border p-3 sm:p-4 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm outline-none disabled:cursor-not-allowed"
                disabled={isAiProcessing || !isAiAvailable}
              />
              <button 
                onClick={handleAiEnhance} 
                disabled={isAiProcessing || !images.length || !isAiAvailable}
                className={`py-3 sm:py-4 px-8 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-all ${
                  isAiAvailable 
                  ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/20 hover:scale-105 active:scale-95' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isAiProcessing ? <Spinner className="w-5 h-5" /> : <MagicWandIcon className="w-5 h-5 text-current" />}
                Enhance
              </button>
            </div>
            {!isAiAvailable && (
              <p className="mt-4 text-[10px] font-bold text-on-surface-variant/40 italic uppercase tracking-widest">
                * To unlock AI features, add `GEMINI_API_KEY` to your environment variables.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
