import { create } from 'zustand';
import { z } from 'zod';

export const name = '@lattice/client-core';

export const MessageSchema = z.object({
  id: z.string(),
  text: z.string().min(1),
});

export const useAppStore = create<{ activeRoomId: string | null }>(() => ({
  activeRoomId: null,
}));
