import { apiFetch } from '../utils/api';
import { ApiResponse } from 'shared';

export interface Todo {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export const TodoService = {
  async getTodos(): Promise<ApiResponse<Todo[]>> {
    return apiFetch('/todos', { method: 'GET' });
  },

  async createTodo(data: { title: string; description?: string; }): Promise<ApiResponse<Todo>> {
    return apiFetch('/todos', {
      method: 'POST',
      data,
    });
  },

  async updateTodo(id: number, data: { title?: string; description?: string; isCompleted?: boolean; }): Promise<ApiResponse<Todo>> {
    return apiFetch(`/todos/${id}`, {
      method: 'PATCH',
      data,
    });
  },

  async deleteTodo(id: number): Promise<ApiResponse<Todo>> {
    return apiFetch(`/todos/${id}`, {
      method: 'DELETE',
    });
  }
};
