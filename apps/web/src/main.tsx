import { configureApiClient, name as coreName, useAppStore } from '@lattice/client-core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';

configureApiClient(import.meta.env.VITE_API_URL);

function App() {
  const activeRoomId = useAppStore((s) => s.activeRoomId);

  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold">Lattice Web</h1>
      <p>Connected core: {coreName}</p>
      <p>Active room: {activeRoomId ?? 'none'}</p>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
