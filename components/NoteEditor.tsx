import React, { useState, useEffect, useRef } from 'react';
import { Note } from '../types';
import { editImageWithNanoBanana, EditImageResult } from '../services/geminiService';
import Spinner from './Spinner';
import MagicWandIcon from './icons/MagicWandIcon';
import ImageIcon from './icons/ImageIcon';
import PinIcon from '../PinIcon';
import EyeIcon from '../EyeIcon';
import EyeOffIcon from '../EyeOffIcon';

interface NoteEditorProps {
  noteToEdit: Note | null;
  onSave: (note: Omit<Note, 'createdAt' | 'updatedAt' | 'status'>) => void;
  onClose: () => void;
  isVaultUnlocked: boolean;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ noteToEdit, onSave, onClose, isVaultUnlocked }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [id, setId] = useState<string | undefined>(undefined);

  const [image, setImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setIsPinned(noteToEdit.isPinned);
      setIsHidden(noteToEdit.isHidden);
      setId(noteToEdit.id);
      // Simple check if content is a base64 image URL to display it
      if (noteToEdit.content.startsWith('data:image/')) {
        const [meta, base64] = noteToEdit.content.split(',');
        const mimeType = meta.split(':')[1].split(';')[0];
        setImage({ base64, mimeType });
        setContent(''); // Clear content as it was the image data
      }
    } else {
        // Reset for new note
        setTitle('');
        setContent('');
        setIsPinned(false);
        setIsHidden(false);
        setId(undefined);
        setImage(null);
    }
  }, [noteToEdit]);

  const handleSave = () => {
    if (!title && !content && !image) return;
    onSave({
      id: id || `note_${Date.now()}`,
      title,
      content: image ? `data:${image.mimeType};base64,${image.base64}` : content, // Save image as data URL in content
      isPinned,
      isHidden,
    });
    onClose();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImage({ base64: base64String, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiEdit = async () => {
    if (!image || !aiPrompt) return;
    setIsEditingImage(true);
    setError('');
    try {
      const result: EditImageResult = await editImageWithNanoBanana(image.base64, image.mimeType, aiPrompt);
      if (result.editedImage) {
        setImage(result.editedImage);
      }
      if (result.editedText) {
        setContent(prev => `${prev}\n\nAI suggestion: ${result.editedText}`.trim());
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsEditingImage(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in" onClick={onClose}>
      <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-xl w-full max-w-2xl h-full max-h-[90vh] flex flex-col p-6 m-4" onClick={e => e.stopPropagation()}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-2xl font-bold bg-transparent focus:outline-none mb-4 pb-2 border-b border-gray-200 dark:border-gray-700"
        />
        <textarea
          placeholder="Take a note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-grow bg-transparent focus:outline-none resize-none text-on-surface-variant dark:text-dark-on-surface-variant"
        />

        {image && (
          <div className="my-4 p-2 border rounded-lg relative">
            <img src={`data:${image.mimeType};base64,${image.base64}`} alt="Note content" className="max-h-60 w-auto mx-auto rounded"/>
            <button onClick={() => setImage(null)} className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">X</button>
            <div className="mt-2 flex gap-2">
                <input 
                    type="text"
                    placeholder="Describe edits (e.g., 'add a hat')"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-md bg-background dark:bg-dark-background border border-gray-300 dark:border-gray-600"
                    disabled={isEditingImage}
                />
                <button onClick={handleAiEdit} disabled={isEditingImage || !aiPrompt} className="px-4 py-2 bg-secondary text-white rounded-md flex items-center gap-2 disabled:opacity-50">
                    {isEditingImage ? <Spinner /> : <MagicWandIcon />}
                    Enhance
                </button>
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
        )}

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Add Image">
                <ImageIcon className="w-6 h-6" />
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
            </button>
             <button onClick={() => setIsPinned(!isPinned)} className={`p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 ${isPinned ? 'text-primary' : ''}`} title="Pin Note">
                <PinIcon className="w-6 h-6" />
            </button>
            {isVaultUnlocked && (
                <button onClick={() => setIsHidden(!isHidden)} className={`p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 ${isHidden ? 'text-primary' : ''}`} title={isHidden ? "Unhide Note" : "Hide Note"}>
                    {isHidden ? <EyeOffIcon /> : <EyeIcon />}
                </button>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onClose} className="px-4 py-2 rounded-md text-on-surface dark:text-dark-on-surface hover:bg-gray-100 dark:hover:bg-gray-800">Cancel</button>
            <button onClick={handleSave} className="px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
