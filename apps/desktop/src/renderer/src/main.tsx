import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { name as coreName } from '@lattice/client-core';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main>
      <h1>Lattice Desktop</h1>
      <p>Connected core: {coreName}</p>
    </main>
  </StrictMode>,
);
