import { apiRequest } from './apiClient';
import type { LoginCredentials, RegisterData, Session, User } from '../types/auth';

const AUTH_PATH = '/api/auth';

export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiRequest<Session>(`${AUTH_PATH}/login`, { method: 'POST', body: credentials }),
  register: (data: RegisterData) =>
    apiRequest<User>(`${AUTH_PATH}/register`, { method: 'POST', body: data }),
};
