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
