import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "xl" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

    const variants = {
      default: "bg-slate-800 text-white hover:bg-slate-700",
      primary: "bg-amber-500 text-slate-900 hover:bg-amber-400 shadow-lg hover:shadow-xl",
      secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300",
      outline:
        "border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-400",
      ghost: "hover:bg-slate-100 text-slate-800",
      link: "text-amber-600 underline-offset-4 hover:underline",
    };

    const sizes = {
      default: "h-11 px-5 py-2 text-sm",
      sm: "h-9 px-4 py-1.5 text-xs",
      lg: "h-12 px-6 py-3 text-base",
      xl: "h-14 px-8 py-4 text-lg",
      icon: "h-10 w-10",
    };

    return (
      <Comp
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };