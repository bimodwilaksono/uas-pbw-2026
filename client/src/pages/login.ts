import { navigateTo } from '../router';
import { AuthService } from '../services/auth.service';
import { html } from '../utils/html';

export function renderLogin(container: HTMLElement) {
  container.innerHTML = `
    <div class="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <div class="uk-card uk-card-default w-full max-w-sm shadow-lg border border-zinc-200">
        
        <div class="uk-card-header text-center">
          <h3 class="uk-card-title">Welcome back</h3>
          <p class="uk-text-muted uk-margin-remove-top text-sm">
            Enter your email to sign in to your account
          </p>
        </div>
        
        <div class="uk-card-body">
          <form id="login-form">
            <div class="uk-margin">
              <label class="uk-form-label" for="email">Email</label>
              <div class="uk-form-controls">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="email" type="email" placeholder="m@example.com" required>
              </div>
            </div>
            
            <div class="uk-margin">
              <div class="flex items-center justify-between">
                <label class="uk-form-label" for="password">Password</label>
                <a href="#" class="uk-link-muted text-xs">Forgot your password?</a>
              </div>
              <div class="uk-form-controls mt-1">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="password" type="password" required>
              </div>
            </div>
            
            <div class="uk-margin pt-2">
              <button class="uk-button uk-button-primary w-full font-bold shadow-sm flex items-center justify-center h-10" type="submit">
                Login
              </button>
            </div>
          </form>

        </div>
        
        <div class="uk-card-footer text-center">
          <p class="text-sm text-zinc-500">
            Don't have an account? <a href="/signup" data-link class="uk-link-primary font-medium">Sign up</a>
          </p>
        </div>
        
      </div>
    </div>
  `;
}

export function initLogin() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('email') as HTMLInputElement;
      const passwordInput = document.getElementById('password') as HTMLInputElement;
      const errorMsg = document.getElementById('login-error');
      const submitBtn = loginForm.querySelector('button[type="submit"]') as HTMLButtonElement;

      if (errorMsg) errorMsg.classList.add('uk-hidden');
      if (submitBtn) submitBtn.disabled = true;

      const response = await AuthService.login({
        email: emailInput.value,
        password: passwordInput.value,
      });

      if (submitBtn) submitBtn.disabled = false;

      // Hono backend returns 200 for successful login
      if (response.status === 200 && response.result?.token) {
        localStorage.setItem('token', response.result.token);
        navigateTo('/todo');
      } else {
        if (errorMsg) {
          errorMsg.textContent = response.message || 'Login failed';
          errorMsg.classList.remove('uk-hidden');
        }
      }
    });
  }
}
