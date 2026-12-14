import { z } from 'zod';
import { create } from 'zustand';

export const name = '@lattice/client-core';

export const MessageSchema = z.object({
  id: z.string(),
  text: z.string().min(1),
});

export const useAppStore = create<{ activeRoomId: string | null }>(() => ({
  activeRoomId: null,
}));
