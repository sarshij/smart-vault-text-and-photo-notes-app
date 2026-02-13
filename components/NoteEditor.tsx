/**
 * NoteEditor Component - Premium Redesign
 * Built by SARSHIJ KARN
 */

import React, { useState, useEffect, useRef } from 'react';
import { Note } from '../types';
import { editImageWithNanoBanana, EditImageResult } from '../services/geminiService';
import { isValidImageFile, isValidImageSize, generateId } from '../utils/utils';
import Spinner from './Spinner';
import MagicWandIcon from './icons/MagicWandIcon';
import ImageIcon from './icons/ImageIcon';
import PinIcon from './icons/PinIcon';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';
import TagIcon from './icons/TagIcon';
import PaletteIcon from './icons/PaletteIcon';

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

    const fileArray = Array.from(files);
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
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-3xl overflow-y-auto max-h-[90vh]" onClick={e => e.stopPropagation()}>
        {/* Editor Toolbar - Sticky Top */}
        <div className="sticky top-0 z-20 glass border-b p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsPinned(!isPinned)} className={`p-2 rounded-xl transition-all ${isPinned ? 'bg-accent/20 text-accent ring-2 ring-accent/30' : 'hover:bg-primary/10'}`}>
              <PinIcon className="w-5 h-5" />
            </button>
            {isVaultUnlocked && (
              <button onClick={() => setIsHidden(!isHidden)} className={`p-2 rounded-xl transition-all ${isHidden ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600' : 'hover:bg-primary/10'}`}>
                {isHidden ? <EyeIcon className="w-5 h-5" /> : <EyeOffIcon className="w-5 h-5" />}
              </button>
            )}
            <div className="relative">
              <button onClick={() => setShowColorPicker(!showColorPicker)} className="p-2 rounded-xl hover:bg-primary/10" style={{ color: color === '#ffffff' ? undefined : color }}>
                <PaletteIcon className="w-5 h-5" />
              </button>
              {showColorPicker && (
                <div className="absolute top-full left-0 mt-2 glass p-3 rounded-2xl grid grid-cols-6 gap-2 z-30 animate-scale-in">
                  {colors.map(c => (
                    <button key={c} onClick={() => { setColor(c); setShowColorPicker(false); }} className={`w-6 h-6 rounded-full border border-white/40 ring-2 ${color === c ? 'ring-primary' : 'ring-transparent'}`} style={{ backgroundColor: c }} />
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn-secondary py-1.5">Discard</button>
            <button onClick={handleSave} className="btn-primary py-1.5 px-8">Save Note</button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {error && <div className="p-4 rounded-2xl bg-danger/10 text-danger border border-danger/20 font-bold text-sm animate-shake text-center">{error}</div>}

          <input 
            type="text" value={title} onChange={(e) => setTitle(e.target.value)} 
            placeholder="Give your story a title..." 
            className="w-full text-4xl font-black bg-transparent border-none focus:outline-none placeholder:text-on-surface-variant/20 tracking-tight"
          />

          <textarea 
            value={content} onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your thoughts..."
            className="w-full h-40 bg-transparent border-none focus:outline-none resize-none text-xl font-medium placeholder:text-on-surface-variant/20 leading-relaxed"
          ></textarea>

          {/* Tags Section */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="badge bg-primary/10 text-primary border border-primary/20 flex items-center gap-2 pr-1.5">
                  {tag}
                  <button onClick={() => setTags(tags.filter(t => t !== tag))} className="p-1 hover:bg-primary/20 rounded-full">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-grow group">
                <TagIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40 group-focus-within:text-primary" />
                <input 
                  type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="Add categories (press enter)..."
                  className="w-full input-field pl-10"
                />
              </div>
              <button onClick={handleAddTag} className="btn-secondary">Add</button>
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant/60">Visual Assets</h4>
              <button onClick={() => fileInputRef.current?.click()} className="btn-secondary py-2 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Import Images
              </button>
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} multiple accept="image/*" className="hidden" />
            </div>

            {images.length > 0 && (
              <div className="image-gallery">
                {images.map((img, idx) => (
                  <div key={idx} className="image-item group">
                    <img src={img} className="w-full h-full object-cover" alt="" />
                    <button onClick={() => setImages(images.filter((_, i) => i !== idx))} className="image-remove-btn opacity-100 sm:opacity-0">×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Enhancement - Premium Feature */}
          <div className="mt-8 p-6 glass border-dashed border-2 border-primary/30 rounded-3xl bg-primary/5">
            <div className="flex items-center gap-2 mb-4">
              <MagicWandIcon className="w-5 h-5 text-primary" />
              <h4 className="text-sm font-black uppercase tracking-widest text-primary">Magic Enhance (AI)</h4>
            </div>
            <div className="flex gap-2">
              <input 
                type="text" value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe changes (e.g. 'Add a cyberpunk filter')..."
                className="flex-grow input-field"
                disabled={isAiProcessing}
              />
              <button 
                onClick={handleAiEnhance} 
                disabled={isAiProcessing || !images.length}
                className="btn-primary flex items-center gap-3 disabled:opacity-50 disabled:scale-100"
              >
                {isAiProcessing ? <Spinner className="w-5 h-5" /> : <MagicWandIcon className="w-5 h-5" />}
                Enhance
              </button>
            </div>
            <p className="mt-3 text-[10px] text-on-surface-variant/60 italic">* Requires Gemini API Key in .env file</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
