import client from './client';
import type { AuthResponse } from '../types';

export const loginApi = (email: string, password: string) =>
  client.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data);

export const registerApi = (data: {
  email: string;
  password: string;
  address?: string;
  apartment?: string;
  floor?: string;
  intercom?: string;
  entrance?: string;
  phone?: string;
}) =>
  client
    .post<AuthResponse>('/auth/register', data)
    .then((r) => r.data);
