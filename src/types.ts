export interface Lecturer {
  id: string;
  name: string;
  title: string;
  department: string;
  quote: string;
  avatar: string;
  tributeLetter: string;
  tags?: string[];
  relationship?: string;
  isCustom?: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  category: string;
  dateStr: string;
  description: string;
  highlightText?: string;
}

export interface MemoryPhoto {
  id: string;
  url: string;
  caption?: string;
  date?: string;
  lecturerName?: string;
  x?: number; // percentage positions for interactive canvas
  y?: number;
  rotate?: number;
}

export interface Signature {
  id: string;
  name: string;
  message: string;
  date?: string;
  sticker: string;
  badge: string;
}
