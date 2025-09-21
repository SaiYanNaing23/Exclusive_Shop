import type { ReactNode } from "react";

export type IconButtonProps = {
  icon: ReactNode; // the icon to display (ShoppingCart, Heart, Bell, etc.)
  badgeValue?: number; // badge number
  onClick?: () => void; // click handler
  className?: string; // additional styles
  ariaLabel?: string; // accessibility label
};
