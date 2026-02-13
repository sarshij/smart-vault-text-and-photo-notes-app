/**
 * Represents a note in the SmartVault application
 * Supports full CRUD operations (Create, Read, Update, Delete)
 */
export type Note = {
  /** Unique identifier for the note */
  id: string;

  /** Title of the note */
  title: string;

  /** Main text content of the note */
  content: string;

  /** Whether the note is pinned (appears at top) */
  isPinned: boolean;

  /** Whether the note is hidden (requires vault unlock to view) */
  isHidden: boolean;

  /** Current status of the note */
  status: "active" | "trashed";

  /** ISO 8601 timestamp of note creation */
  createdAt: string;

  /** ISO 8601 timestamp of last update */
  updatedAt: string;

  /** Tags/categories for organization (optional) */
  tags?: string[];

  /** Custom color for the note card (optional, hex color code) */
  color?: string;

  /** Array of base64-encoded images attached to the note (optional) */
  images?: string[];
};

/**
 * View type for navigation between notes and trash
 */
export type View = "notes" | "trash";

/**
 * Statistics data for the dashboard
 */
export type NoteStatistics = {
  /** Total number of active notes */
  totalNotes: number;

  /** Number of pinned notes */
  pinnedNotes: number;

  /** Number of hidden notes */
  hiddenNotes: number;

  /** Number of trashed notes */
  trashedNotes: number;

  /** Estimated localStorage usage in KB */
  storageUsed: number;
};
