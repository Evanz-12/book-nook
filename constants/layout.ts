import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const TAB_COUNT = 4;
const CART_TAB_INDEX = 2; // Home, Search, Cart, Library

// Approximate on-screen position of the Cart tab icon, used as the landing
// point for the FlyToCartAnimation. The bottom tab bar splits the screen
// width evenly, so the Cart tab sits at its slot's horizontal center.
export const CART_ICON_POSITION = {
  x: (width / TAB_COUNT) * (CART_TAB_INDEX + 0.5),
  y: height - 32,
};
