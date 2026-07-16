import { apiFetch } from '../utils/api';
import { ApiResponse } from 'shared';
export const AuthService = {
  signup(data: { name: string; email: string; password: string; }): Promise<ApiResponse> {
    return apiFetch('/auth/signup', {
      method: 'POST',
      data,
    });
  },

  login(data: { email: string; password: string; }): Promise<ApiResponse> {
    return apiFetch('/auth/login', {
      method: 'POST',
      data,
    });
  }
};
