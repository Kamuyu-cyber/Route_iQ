import { create } from 'zustand';

interface AuthState {
  user: any | null;
  role: 'admin' | 'sales' | 'driver' | null;
  setUser: (user: any) => void;
  setRole: (role: 'admin' | 'sales' | 'driver' | null) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  setUser: (user) => set({ user }),
  setRole: (role) => set({ role }),
  signOut: () => set({ user: null, role: null }),
}));
