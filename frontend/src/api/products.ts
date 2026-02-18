import client from './client';
import type { Product } from '../types';

export const getProducts = (category?: string) =>
  client
    .get<Product[]>('/products', { params: category ? { category } : {} })
    .then((r) => r.data);

interface ProductPayload {
  name: string;
  price: number;
  description: string;
  categoryId: string;
  imageFile?: File | null;
}

function buildFormData(data: ProductPayload): FormData {
  const fd = new FormData();
  fd.append('name', data.name);
  fd.append('price', String(data.price));
  fd.append('description', data.description);
  fd.append('categoryId', data.categoryId);
  if (data.imageFile) {
    fd.append('image', data.imageFile);
  }
  return fd;
}

export const createProduct = (data: ProductPayload) =>
  client.post<Product>('/products', buildFormData(data)).then((r) => r.data);

export const updateProduct = (id: string, data: ProductPayload) =>
  client.put<Product>(`/products/${id}`, buildFormData(data)).then((r) => r.data);

export const deleteProduct = (id: string) =>
  client.delete(`/products/${id}`).then((r) => r.data);
