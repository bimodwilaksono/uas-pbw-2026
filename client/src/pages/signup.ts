import { navigateTo } from '../router';
import { AuthService } from '../services/auth.service';
import { html } from '../utils/html';

export function renderSignup(container: HTMLElement) {
  container.innerHTML = html`
    <div
      class="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#e0eafc_0%,#cfdef3_100%)] p-4 relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div class="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-indigo-200/30 blur-3xl"></div>
        <div class="absolute bottom-[10%] -right-[5%] w-[40%] h-[40%] rounded-full bg-purple-200/30 blur-3xl"></div>
      </div>
      <div
        class="uk-card uk-card-default w-full max-w-sm shadow-xl border border-zinc-200/60 backdrop-blur-sm bg-white/80 relative z-10">
    
        <div class="uk-card-header text-center pb-6 pt-8">
          <h3 class="uk-card-title font-bold text-2xl mb-3">Create an account</h3>
          <p class="uk-text-muted uk-margin-remove-top text-sm">
            Enter your details to sign up for a new account
          </p>
        </div>
    
        <div class="uk-card-body">
          <form id="signup-form" class="space-y-6">
            <div>
              <label class="uk-form-label font-medium mb-1.5 block" for="name">Name</label>
              <div class="uk-form-controls">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="name" type="text" placeholder="John Doe"
                  required>
              </div>
            </div>
    
            <div>
              <label class="uk-form-label font-medium mb-1.5 block" for="email">Email</label>
              <div class="uk-form-controls">
                <input class="uk-input bg-zinc-50 border border-zinc-200" id="email" type="email"
                  placeholder="m@example.com" required>
              </div>
            </div>
    
            <div>
              <label class="uk-form-label font-medium mb-1.5 block" for="password">Password</label>
              <div class="uk-form-controls relative">
                <input class="uk-input bg-zinc-50 border border-zinc-200 pr-10" id="password" type="password" required>
                <button type="button" id="toggle-password" class="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none h-10">
                  <span id="password-eye-icon" uk-icon="icon: eye" class="text-zinc-400 transition-colors"></span>
                </button>
              </div>
            </div>
    
            <div class="pt-2">
              <button
                class="uk-button px-6 rounded-lg w-full font-bold shadow-md flex items-center justify-center h-10 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white border-0 transition-all"
                type="submit">
                Create Account
              </button>
            </div>
            <div id="signup-error" class="uk-text-danger uk-text-small mt-3 uk-hidden text-center"></div>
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
  const toggleBtn = document.getElementById('toggle-password');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const passwordInput = document.getElementById('password') as HTMLInputElement;
      const eyeIcon = document.getElementById('password-eye-icon');
      if (passwordInput && eyeIcon) {
        if (passwordInput.type === 'password') {
          passwordInput.type = 'text';
          eyeIcon.setAttribute('uk-icon', 'icon: eye-slash');
        } else {
          passwordInput.type = 'password';
          eyeIcon.setAttribute('uk-icon', 'icon: eye');
        }
      }
    });
  }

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
