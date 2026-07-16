import { navigateTo } from '../router';
import { AuthService } from '../services/auth.service';
import { html } from '../utils/html';

export function renderSignup(container: HTMLElement) {
  container.innerHTML = `
    <div class="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <div class="uk-card uk-card-default w-full max-w-sm shadow-lg border border-zinc-200">
        
        <div class="uk-card-header text-center">
          <h3 class="uk-card-title">Create an account</h3>
          <p class="uk-text-muted uk-margin-remove-top text-sm">
            Enter your details below to create your account
          </p>
        </div>
        
        <div class="uk-card-body">
          <form id="signup-form">
            <div class="uk-margin">
              <label class="uk-form-label" for="name">Name</label>
              <div class="uk-form-controls">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="name" type="text" placeholder="John Doe" required>
              </div>
            </div>

            <div class="uk-margin">
              <label class="uk-form-label" for="email">Email</label>
              <div class="uk-form-controls mt-1">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="email" type="email" placeholder="m@example.com" required>
              </div>
            </div>
            
            <div class="uk-margin">
              <label class="uk-form-label" for="password">Password</label>
              <div class="uk-form-controls mt-1">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="password" type="password" required>
              </div>
            </div>
            
            <div class="uk-margin pt-2">
              <button class="uk-button uk-button-primary w-full font-bold shadow-sm flex items-center justify-center h-10" type="submit">
                Sign Up
              </button>
            </div>
          </form>

        </div>
        
        <div class="uk-card-footer text-center">
          <p class="text-sm text-zinc-500">
            Already have an account? <a href="/" data-link class="uk-link-primary font-medium">Log in</a>
          </p>
        </div>
        
      </div>
    </div>
  `;
}

export function initSignup() {
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('name') as HTMLInputElement;
      const emailInput = document.getElementById('email') as HTMLInputElement;
      const passwordInput = document.getElementById('password') as HTMLInputElement;
      const errorMsg = document.getElementById('signup-error');
      const submitBtn = signupForm.querySelector('button[type="submit"]') as HTMLButtonElement;

      if (errorMsg) errorMsg.classList.add('uk-hidden');
      if (submitBtn) submitBtn.disabled = true;

      const response = await AuthService.signup({
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
      });

      if (submitBtn) submitBtn.disabled = false;

      if (response.status === 201 && response.result?.token) {
        localStorage.setItem('token', response.result.token);
        navigateTo('/todo');
      } else {
        if (errorMsg) {
          errorMsg.textContent = response.message || 'Signup failed';
          errorMsg.classList.remove('uk-hidden');
        }
      }
    });
  }
}
