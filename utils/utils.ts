/**
 * SmartVault Notes - Utility Functions
 * Helper functions for note management and data operations
 * Built by SARSHIJ KARN
 */

import { Note } from '../types';

/**
 * Validates if a string is a valid hex color code
 * @param color - Color string to validate
 * @returns true if valid hex color, false otherwise
 */
export const isValidColor = (color: string): boolean => {
  return /^#[0-9A-F]{6}$/i.test(color);
};

/**
 * Validates note data structure
 * @param note - Note object to validate
 * @returns true if valid, false otherwise
 */
export const validateNote = (note: Partial<Note>): boolean => {
  if (!note.id || typeof note.id !== 'string') return false;
  if (note.title !== undefined && typeof note.title !== 'string') return false;
  if (note.content !== undefined && typeof note.content !== 'string') return false;
  return true;
};

/**
 * Validates PIN format (4-digit number)
 * @param pin - PIN string to validate
 * @returns true if valid 4-digit PIN, false otherwise
 */
export const validatePin = (pin: string): boolean => {
  return /^\d{4}$/.test(pin);
};

/**
 * Validates image file type
 * @param file - File object to validate
 * @returns true if valid image type, false otherwise
 */
export const isValidImageFile = (file: File): boolean => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  return validTypes.includes(file.type);
};

/**
 * Validates image file size (max 5MB)
 * @param file - File object to validate
 * @returns true if within size limit, false otherwise
 */
export const isValidImageSize = (file: File): boolean => {
  const maxSizeInBytes = 5 * 1024 * 1024; // 5MB
  return file.size <= maxSizeInBytes;
};

/**
 * Sanitizes user input to prevent XSS
 * @param input - User input string
 * @returns Sanitized string
 */
export const sanitizeInput = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

/**
 * Truncates text to specified length with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Formats date for display
 * @param dateString - ISO date string
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Generates a unique ID for notes
 * @returns Unique ID string
 */
export const generateId = (): string => {
  return `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Estimates localStorage usage
 * @returns Estimated storage in KB
 */
export const getStorageUsage = (): number => {
  let totalSize = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      totalSize += localStorage[key].length + key.length;
    }
  }
  return Math.round(totalSize / 1024); // Convert to KB
};

/**
 * Downloads data as JSON file
 * @param data - Data to export
 * @param filename - Name of the file
 */
export const downloadJSON = (data: any, filename: string): void => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Debounce function for performance optimization
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
