import UIkit from 'uikit';
import { navigateTo } from '../router';
import { TodoService, Todo } from '../services/todo.service';
import { html } from '../utils/html';

export function renderTodo(container: HTMLElement) {
  container.innerHTML = `
    <!-- Top Navbar -->
    <nav class="uk-navbar-container bg-white border-b border-zinc-200" uk-navbar>
      <div class="uk-container max-w-6xl mx-auto w-full">
        <div uk-navbar>
          <div class="uk-navbar-left">
            <a class="uk-navbar-item uk-logo font-bold text-xl" href="/" data-link>TodoApp</a>
            <ul class="uk-navbar-nav">
              <li class="uk-active"><a href="/todo" data-link>Home</a></li>
            </ul>
          </div>
          <div class="uk-navbar-right">
            <div class="uk-navbar-item">
              <button id="logoutBtn" class="uk-button uk-button-default text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">Logout</button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="uk-container my-10 py-8 mx-auto max-w-6xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-xl shadow-lg overflow-hidden border border-zinc-200 mx-0">

        <!-- Left Column -->
        <div class="lg:col-span-4 bg-primary text-primary-foreground p-10 flex flex-col justify-center">
          <div class="mb-10 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mx-auto opacity-75"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
          </div>
          <h2 class="text-3xl font-bold mb-4">To-Do List App</h2>
          <p class="opacity-75 leading-loose">
            Catat kegiatanmu dengan mudah, dan jangan pernah lupakan tugas penting!
          </p>
          <div class="mt-auto pt-10">
            <div class="flex items-center opacity-75">
              <small>Bimo Laksono - A18.2025.00201</small>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="lg:col-span-8 p-6 md:p-10 flex flex-col bg-white">

          <!-- Header -->
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-2xl font-bold text-zinc-900 mb-0">Kelola Tugas</h3>
            <span id="taskCount" class="uk-badge uk-badge-primary px-3 py-2">0 Kegiatan</span>
          </div>

          <!-- Form Section -->
          <div class="uk-card uk-card-default uk-card-body rounded-xl mb-6 bg-zinc-50 p-6 shadow-sm border-0">
            <form id="todoListForm">
              <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div class="md:col-span-5">
                  <label for="namaKegiatan" class="uk-form-label text-muted-foreground mb-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path><path d="m15 5 4 4"></path></svg>
                    Nama Kegiatan
                  </label>
                  <div class="uk-form-controls">
                    <input type="text" class="uk-input rounded-lg shadow-sm border-zinc-200" id="namaKegiatan" placeholder="Nama Kegiatan" required>
                  </div>
                </div>
                <div class="md:col-span-4">
                  <label for="tanggalKegiatan" class="uk-form-label text-muted-foreground mb-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
                    Tanggal
                  </label>
                  <div class="uk-form-controls">
                    <input type="date" class="uk-input rounded-lg shadow-sm border-zinc-200" id="tanggalKegiatan" required>
                  </div>
                </div>
                <div class="md:col-span-3">
                  <button type="submit" class="uk-button uk-button-primary w-full font-bold shadow-sm flex items-center justify-center h-10">
                    Tambah
                  </button>
                </div>
              </div>
            </form>
          </div>

          <!-- Table Section -->
          <div class="flex-grow overflow-auto">
            <table class="uk-table uk-table-hover uk-table-middle uk-table-divider mb-0">
              <thead>
                <tr>
                  <th class="w-12">No</th>
                  <th>Nama Kegiatan</th>
                  <th>Tanggal</th>
                  <th class="text-center">Status</th>
                  <th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody id="todos-table-body">
                <!-- Demo Data -->
                <tr>
                  <td>1</td>
                  <td>Belajar Hono & React</td>
                  <td>2026-07-20</td>
                  <td class="text-center"><span class="uk-badge uk-badge-secondary">Pending</span></td>
                  <td class="text-center">
                    <button class="uk-button uk-button-default uk-button-small px-2 border-zinc-200" uk-toggle="target: #editModal">Edit</button>
                    <button class="uk-button uk-button-danger uk-button-small px-2" uk-toggle="target: #deleteConfirmModal">Hapus</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Edit Modal -->
      <div id="editModal" uk-modal>
        <div class="uk-modal-dialog uk-modal-body rounded-xl shadow-lg border-0">
          <button class="uk-modal-close-default" type="button" uk-close></button>
          <h2 class="uk-modal-title font-bold text-xl mb-4">Edit Kegiatan</h2>
          <form id="editTodoForm">
            <div class="uk-margin">
              <label class="uk-form-label" for="editNamaKegiatan">Nama Kegiatan</label>
              <div class="uk-form-controls mt-2">
                <input type="text" class="uk-input bg-zinc-50 border border-zinc-200" id="editNamaKegiatan" placeholder="Nama Kegiatan" required>
              </div>
            </div>
            <div class="uk-margin">
              <label class="uk-form-label" for="editTanggalKegiatan">Tanggal</label>
              <div class="uk-form-controls mt-2">
                <input type="date" class="uk-input bg-zinc-50 border border-zinc-200" id="editTanggalKegiatan" required>
              </div>
            </div>
            <div class="uk-margin-top text-right pt-4 border-t border-zinc-100">
              <button class="uk-button uk-button-default uk-modal-close" type="button">Batal</button>
              <button class="uk-button uk-button-primary" type="submit">Simpan Perubahan</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div id="deleteConfirmModal" uk-modal>
        <div class="uk-modal-dialog uk-modal-body rounded-xl shadow-lg border-0 text-center">
          <button class="uk-modal-close-default" type="button" uk-close></button>
          <div class="mb-4 text-destructive flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-red-500"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
          </div>
          <h2 class="uk-modal-title font-bold text-xl mb-2">Hapus Kegiatan?</h2>
          <p class="text-muted-foreground text-sm mb-6 opacity-70">Apakah Anda yakin untuk menghapus kegiatan ini?</p>
          <div class="flex justify-center gap-4">
            <button class="uk-button uk-button-default uk-modal-close flex-1" type="button">Batal</button>
            <button class="uk-button uk-button-danger flex-1" type="button" id="confirmDeleteBtn">Hapus</button>
          </div>
        </div>
      </div>
    </main>
  `;
}

// Global state for the page
let todos: Todo[] = [];
let editingTodoId: number | null = null;
let deletingTodoId: number | null = null;

export function initTodo() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      navigateTo('/');
    });
  }

  // Load initial data
  fetchAndRenderTodos();

  // Add Todo Form
  const addForm = document.getElementById('todoListForm') as HTMLFormElement;
  if (addForm) {
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = (document.getElementById('namaKegiatan') as HTMLInputElement).value;
      const date = (document.getElementById('tanggalKegiatan') as HTMLInputElement).value;

      const submitBtn = addForm.querySelector('button[type="submit"]') as HTMLButtonElement;
      if (submitBtn) submitBtn.disabled = true;

      await TodoService.createTodo({ title, description: date });

      if (submitBtn) submitBtn.disabled = false;
      addForm.reset();
      fetchAndRenderTodos();
    });
  }

  // Event Delegation for Table Actions (Edit, Delete, Toggle Status)
  const tbody = document.getElementById('todos-table-body');
  if (tbody) {
    tbody.addEventListener('click', async (e) => {
      const target = e.target as HTMLElement;

      // Delete Button Clicked
      const deleteBtn = target.closest('.btn-delete');
      if (deleteBtn) {
        deletingTodoId = Number(deleteBtn.getAttribute('data-id'));
      }

      // Edit Button Clicked
      const editBtn = target.closest('.btn-edit');
      if (editBtn) {
        editingTodoId = Number(editBtn.getAttribute('data-id'));
        const todoToEdit = todos.find(t => t.id === editingTodoId);
        if (todoToEdit) {
          (document.getElementById('editNamaKegiatan') as HTMLInputElement).value = todoToEdit.title;
          (document.getElementById('editTanggalKegiatan') as HTMLInputElement).value = todoToEdit.description || '';
        }
      }

      // Status Badge Clicked (Toggle complete)
      const completeBtn = target.closest('.btn-complete');
      if (completeBtn) {
        const id = Number(completeBtn.getAttribute('data-id'));
        const todo = todos.find(t => t.id === id);
        if (todo) {
          await TodoService.updateTodo(id, { isCompleted: !todo.isCompleted });
          fetchAndRenderTodos();
        }
      }
    });
  }

  // Edit Submit Form
  const editForm = document.getElementById('editTodoForm') as HTMLFormElement;
  if (editForm) {
    editForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!editingTodoId) return;

      const title = (document.getElementById('editNamaKegiatan') as HTMLInputElement).value;
      const date = (document.getElementById('editTanggalKegiatan') as HTMLInputElement).value;

      const submitBtn = editForm.querySelector('button[type="submit"]') as HTMLButtonElement;
      if (submitBtn) submitBtn.disabled = true;

      await TodoService.updateTodo(editingTodoId, { title, description: date });

      if (submitBtn) submitBtn.disabled = false;

      // Close Modal programmatically
      UIkit.modal(document.getElementById('editModal')!).hide();
      fetchAndRenderTodos();
    });
  }

  // Delete Confirm Button
  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', async () => {
      if (!deletingTodoId) return;

      (confirmDeleteBtn as HTMLButtonElement).disabled = true;
      await TodoService.deleteTodo(deletingTodoId);
      (confirmDeleteBtn as HTMLButtonElement).disabled = false;

      UIkit.modal(document.getElementById('deleteConfirmModal')!).hide();
      fetchAndRenderTodos();
    });
  }
}

async function fetchAndRenderTodos() {
  const tbody = document.getElementById('todos-table-body');
  // Loading state
  if (tbody) {
    tbody.innerHTML = html`
      <tr>
        <td colspan="5" class="text-center py-16">
          <div class="flex flex-col items-center justify-center opacity-75">
            <div uk-spinner="ratio: 1.5" class="mb-4 text-primary"></div>
            <p class="text-sm font-medium text-zinc-500">Memuat kegiatan...</p>
          </div>
        </td>
      </tr>
    `;
  }

  const res = await TodoService.getTodos();
  todos = res.result || [];
  const isEmptyTodos = todos?.length === 0;

  const countEl = document.getElementById('taskCount');
  if (countEl) countEl.textContent = `${todos.length} Kegiatan`;

  if (!tbody) return;

  if (isEmptyTodos) {
    tbody.innerHTML = html`
      <tr>
        <td colspan="5" class="text-center py-12 text-muted-foreground">
          <div class="flex flex-col items-center justify-center opacity-75">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mb-4">
              <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <path d="M12 11h4" />
              <path d="M12 16h4" />
              <path d="M8 11h.01" />
              <path d="M8 16h.01" /></svg>
            <p class="text-lg font-medium text-zinc-900 mb-1">Belum ada kegiatan</p>
            <p class="text-sm">Mulai tambahkan kegiatan baru Anda di atas.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = todos.map((todo, index) => html`
    <tr>
      <td>${index + 1}</td>
      <td class="${todo.isCompleted ? 'line-through text-zinc-400' : ''}">${todo.title}</td>
      <td class="${todo.isCompleted ? 'text-zinc-400' : ''}">${todo.description || '-'}</td>
      <td class="text-center align-middle">
        <input type="checkbox" 
          class="btn-complete uk-checkbox w-5 h-5 cursor-pointer rounded border-zinc-300 text-indigo-500 focus:ring-indigo-500 transition-all" 
          data-id="${todo.id}" 
          ${todo.isCompleted ? 'checked' : ''}>
      </td>
      <td class="text-center">
        <button class="btn-edit uk-button uk-button-default uk-button-small px-2 border-zinc-200"
          uk-toggle="target: #editModal" data-id="${todo.id}">Edit</button>
        <button class="btn-delete uk-button uk-button-danger uk-button-small px-2" uk-toggle="target: #deleteConfirmModal"
          data-id="${todo.id}">Hapus</button>
      </td>
    </tr>
  `).join('');
}
