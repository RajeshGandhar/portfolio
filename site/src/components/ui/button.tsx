"use client";

import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8ff3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080b0f] disabled:pointer-events-none disabled:opacity-40 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#a8ff3e] text-[#080b0f] hover:bg-[#bfff6b] active:bg-[#7acc2e] shadow-[0_0_20px_rgba(168,255,62,0.25)] hover:shadow-[0_0_32px_rgba(168,255,62,0.4)]",
        secondary:
          "bg-transparent border border-[rgba(255,255,255,0.12)] text-[#f0f4f8] hover:border-[rgba(168,255,62,0.4)] hover:text-[#a8ff3e] hover:bg-[rgba(168,255,62,0.05)]",
        ghost:
          "bg-transparent text-[#8b95a1] hover:text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.04)]",
        destructive:
          "bg-[rgba(239,68,68,0.1)] text-[#ef4444] border border-[rgba(239,68,68,0.2)] hover:bg-[rgba(239,68,68,0.2)]",
        accent:
          "bg-[rgba(168,255,62,0.08)] text-[#a8ff3e] border border-[rgba(168,255,62,0.2)] hover:bg-[rgba(168,255,62,0.15)] hover:border-[rgba(168,255,62,0.4)]",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-5 text-sm rounded-lg",
        lg: "h-12 px-7 text-base rounded-xl",
        xl: "h-14 px-9 text-lg rounded-xl",
        icon: "h-10 w-10 rounded-lg",
        "icon-sm": "h-8 w-8 rounded-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
