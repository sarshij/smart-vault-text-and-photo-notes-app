
export type Note = {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isHidden: boolean;
  status: 'active' | 'trashed';
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
};

export type View = 'notes' | 'trash';
