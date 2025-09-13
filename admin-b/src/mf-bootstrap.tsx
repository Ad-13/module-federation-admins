import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';

import App from './App';

let root: ReturnType<typeof createRoot> | null = null;

export const mount = (el?: HTMLElement, isStandalone: boolean = false, basePath: string = '/') => {
  console.log('[remoteAdminB] mount', { el, isStandalone, basePath });
  const rootEl = el ?? document.getElementById('root')!;
  root = createRoot(rootEl);
  root.render(
    isStandalone ? (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    ) : (
      <MemoryRouter initialEntries={[basePath]}>
        <App />
      </MemoryRouter>
    )
  );
};

export const unmount = () => {
  if (root) {
    root.unmount();
    root = null;
  }
};
