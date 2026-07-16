import { renderLogin, initLogin } from './pages/login';
import { renderTodo, initTodo } from './pages/todo';
import { renderSignup, initSignup } from './pages/signup';
import { render404 } from './pages/404';

const root = document.getElementById('root') as HTMLDivElement;

interface Route {
  render: (container: HTMLElement) => void;
  init?: () => void;
  protected?: boolean; // Requires login
  guestOnly?: boolean; // Requires NOT being logged in
}

// Simple check for auth state (we'll look for a token in localStorage)
function isAuthenticated(): boolean {
  return !!localStorage.getItem('token');
}

const routes: Record<string, Route> = {
  '/': {
    render: renderLogin,
    guestOnly: true,
    init: initLogin
  },
  '/signup': {
    render: renderSignup,
    guestOnly: true,
    init: initSignup
  },
  '/todo': {
    render: renderTodo,
    protected: true,
    init: initTodo
  }
};

/**
 * Basic History API Router
 */
function router() {
  const path = window.location.pathname;
  
  // Find the matched route
  const route = routes[path];
  
  // Handle 404 Not Found
  if (!route) {
    render404(root);
    return;
  }

  // Handle Protected Routes (e.g. /todo)
  if (route.protected && !isAuthenticated()) {
    // Redirect to login if trying to access protected route without auth
    window.history.replaceState(null, '', '/');
    router(); // Re-trigger router
    return;
  }

  // Handle Guest-Only Routes (e.g. /login, /signup)
  if (route.guestOnly && isAuthenticated()) {
    // Redirect to app if trying to access login while already authenticated
    window.history.replaceState(null, '', '/todo');
    router();
    return;
  }
  
  // Render the HTML
  route.render(root);
  
  // Initialize page-specific event listeners
  if (route.init) {
    route.init();
  }
}

/**
 * Push new state and re-render
 */
export function navigateTo(url: string) {
  window.history.pushState(null, '', url);
  router();
}

/**
 * Initialize event listeners and start router
 */
export function initRouter() {
  // Listen for browser back/forward buttons
  window.addEventListener('popstate', router);

  // Delegate link clicks globally to use internal routing
  document.body.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const anchor = target.closest('a');
    if (anchor && anchor.hasAttribute('data-link')) {
      e.preventDefault();
      navigateTo(anchor.getAttribute('href') || '/');
    }
  });

  // Run initial route rendering
  router();
}
