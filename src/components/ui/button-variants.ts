import { cva } from "class-variance-authority";

export const buttonVariants = cva("button", {
  variants: {
    variant: {
      primary: "button-primary",
      secondary: "button-secondary",
      light: "button-light",
      ghost: "button-ghost",
    },
    size: {
      default: "button-md",
      lg: "button-lg",
      sm: "button-sm",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
});
