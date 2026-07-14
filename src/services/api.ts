import axios from 'axios';
import type { Note, NoteInput } from '../types/note';

const API_URL = import.meta.env.VITE_API_URL || '/api/notes';

export const getNotes = async (): Promise<Note[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

const createPayload = (data: NoteInput) => {
  if (data.attachment) {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('content', data.content);
    formData.append('attachment', data.attachment);
    return formData;
  }
  return data;
};

export const createNote = async (data: NoteInput): Promise<Note> => {
  const payload = createPayload(data);
  const response = await axios.post(API_URL, payload, {
    headers: data.attachment ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' }
  });
  return response.data;
};

export const updateNote = async (id: number, data: NoteInput): Promise<Note> => {
  const payload = createPayload(data);
  const response = await axios.put(`${API_URL}/${id}`, payload, {
    headers: data.attachment ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' }
  });
  return response.data;
};

export const deleteNote = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
