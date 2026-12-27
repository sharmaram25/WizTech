import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// The PIN code someone asked about. Asked once, then known on every product and at checkout.
const usePinStore = create(persist((set) => ({ pin: '', setPin: (pin) => set({ pin }) }), { name: 'pin' }));

export default usePinStore;
