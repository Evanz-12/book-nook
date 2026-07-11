import { View } from 'react-native';
import { create } from 'zustand';
import useCartStore from './cartStore';

export interface FabPosition {
  x: number;
  y: number;
}

// The FAB now renders once at the app root (see App.tsx) so its absolute
// positioning is always relative to the true window, not to whichever
// screen happens to be mounting it. Screens that need its exact on-screen
// spot (the fly-to-cart animation target) can't get there via props/refs
// since they aren't its parent, so the root registers its native view here
// instead — plain module state, not reactive Zustand state, since it's a
// mutable handle rather than something that should trigger re-renders.
let fabViewRef: View | null = null;

export const registerFabRef = (instance: View | null): void => {
  fabViewRef = instance;
};

export const measureFabPosition = (
  callback: (position: FabPosition) => void
): void => {
  fabViewRef?.measureInWindow((x, y, width, height) => {
    callback({ x: x + width / 2, y: y + height / 2 });
  });
};

interface FabState {
  // null until the user drags it at least once — callers fall back to
  // their own default corner position in that case.
  position: FabPosition | null;
  dismissed: boolean;
  setPosition: (position: FabPosition) => void;
  dismiss: () => void;
}

const useFabStore = create<FabState>((set) => ({
  position: null,
  dismissed: false,
  setPosition: (position) => set({ position }),
  dismiss: () => set({ dismissed: true }),
}));

const totalQuantity = (items: { quantity: number }[]): number =>
  items.reduce((sum, item) => sum + item.quantity, 0);

// Bring the FAB back whenever the cart's item count goes up, regardless of
// which screen or control (Add to Cart, the Cart screen's + stepper, etc.)
// caused the increase.
//
// Compares `state.items`/`prevState.items` directly rather than calling
// `getTotalItems()` on each — that method reads the store's *current*
// items on every call, so `prevState.getTotalItems()` doesn't return a
// snapshot of the old total, it silently returns the same (new) total as
// `state.getTotalItems()` since Zustand carries the same function
// reference forward across updates. That made this comparison always
// false, so a dismissed FAB never came back until something else (e.g.
// navigating to the Cart screen, which re-reads live state) rendered it.
useCartStore.subscribe((state, prevState) => {
  if (totalQuantity(state.items) > totalQuantity(prevState.items)) {
    useFabStore.setState({ dismissed: false });
  }
});

export default useFabStore;
