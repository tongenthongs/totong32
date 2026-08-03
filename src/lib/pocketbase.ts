import PocketBase from 'pocketbase';

export const POCKETBASE_URL = (import.meta as any).env?.VITE_POCKETBASE_URL || 'https://pb.entong.site';

export const pb = new PocketBase(POCKETBASE_URL);

// Disable auto cancellation so Realtime SSE and polling never get cancelled on re-renders
pb.autoCancellation(false);


