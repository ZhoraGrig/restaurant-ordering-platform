import client from './client';
import type { User } from '../types';

export const getMe = () =>
  client.get<User>('/users/me').then((r) => r.data);

export const updateAddress = (data: {
  address: string;
  apartment?: string;
  floor?: string;
  intercom?: string;
  entrance?: string;
  phone?: string;
}) =>
  client.patch<User>('/users/me', data).then((r) => r.data);
