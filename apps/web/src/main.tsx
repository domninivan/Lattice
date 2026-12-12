import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { name as coreName } from '@lattice/client-core';

function App() {
  return (
    <main>
      <h1>Lattice Web</h1>
      <p>Connected core: {coreName}</p>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
