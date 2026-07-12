import axios from 'axios';
import type { Note, NoteInput } from '../types/note';

const API_URL = import.meta.env.VITE_API_URL || '/api/notes';

export const getNotes = async (): Promise<Note[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createNote = async (data: NoteInput): Promise<Note> => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updateNote = async (id: number, data: NoteInput): Promise<Note> => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteNote = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
