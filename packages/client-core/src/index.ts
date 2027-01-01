import { z } from 'zod';
import { create } from 'zustand';

import { client } from './api/gen/client.gen';

export * from './api/gen';
export * from './api/gen/@tanstack/react-query.gen';
export { client };

export function configureApiClient(baseUrl?: string): void {
  const trimmed = baseUrl?.trim();
  if (trimmed) {
    client.setConfig({ baseUrl: trimmed });
  }
}

export const name = '@lattice/client-core';

export const MessageSchema = z.object({
  id: z.string(),
  text: z.string().min(1),
});

export const useAppStore = create<{ activeRoomId: string | null }>(() => ({
  activeRoomId: null,
}));
