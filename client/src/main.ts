import './index.css';
import UIkit from 'uikit';
import Icons from 'uikit/dist/js/uikit-icons';
import { initRouter } from './router';

// Initialize UIkit icons
UIkit.use(Icons);

// Start the application router
initRouter();
