import { App } from '@mikosoft/dodo';
import { $routes, $debugOpts } from './conf/index.js';

function initBootstrapDropdowns() {
  if (!window.bootstrap) return;
  document.querySelectorAll('[data-bs-toggle="dropdown"]').forEach(el => {
    window.bootstrap.Dropdown.getOrCreateInstance(el);
  });
}

const app = new App();
app
  .debug($debugOpts)
  .postflight([initBootstrapDropdowns])
  .ssr()
  .routes($routes)
  .listen();
