export interface Note {
  id: number;
  title: string;
  content: string;
  attachmentPath?: string;
  attachmentUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type NoteInput = Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'attachmentPath' | 'attachmentUrl'> & {
  attachment?: File | null;
};
