import client from './client';
import type { Category } from '../types';

export const getCategories = () =>
  client.get<Category[]>('/categories').then((r) => r.data);

export const createCategory = (name: string) =>
  client.post<Category>('/categories', { name }).then((r) => r.data);

export const updateCategory = (id: string, name: string) =>
  client.put<Category>(`/categories/${id}`, { name }).then((r) => r.data);

export const deleteCategory = (id: string) =>
  client.delete(`/categories/${id}`).then((r) => r.data);
