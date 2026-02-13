/**
 * SmartVault Notes - Utility Functions
 * Helper functions for note management and data operations
 * Built by SARSHIJ KARN
 */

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
