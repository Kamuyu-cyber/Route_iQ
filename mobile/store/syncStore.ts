import { create } from 'zustand';

interface SyncState {
  queue: any[];
  addToQueue: (item: any) => void;
  processQueue: () => Promise<void>;
}

export const useSyncStore = create<SyncState>((set, get) => ({
  queue: [],
  addToQueue: (item) => set((state) => ({ queue: [...state.queue, item] })),
  processQueue: async () => {
    const { queue } = get();
    if (queue.length === 0) return;
    
    // Logic to upload queued shelf scans when online
    console.log('Processing sync queue...');
  },
}));
