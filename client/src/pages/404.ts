import { html } from '../utils/html';

export function render404(container: HTMLElement) {
  container.innerHTML = html`
    <div class="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-4">
      <div class="text-center">
        <h1 class="text-9xl font-extrabold text-zinc-200">404</h1>
        <h2 class="text-3xl font-bold text-zinc-900 mt-4">Page Not Found</h2>
        <p class="text-zinc-500 mt-2 mb-8">The page you are looking for doesn't exist or has been moved.</p>
        <a href="/" data-link class="uk-button uk-button-primary font-bold shadow-sm">
          Go back home
        </a>
      </div>
    </div>
  `;
}
