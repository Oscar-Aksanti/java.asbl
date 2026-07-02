import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white shadow-sm hover:bg-primary-600 hover:-translate-y-0.5 hover:shadow-md",
        secondary:
          "bg-secondary text-white shadow-sm hover:bg-secondary-600 hover:-translate-y-0.5 hover:shadow-md",
        accent:
          "bg-accent text-white shadow-sm hover:bg-accent-600 hover:-translate-y-0.5 hover:shadow-md",
        outline:
          "border border-neutral-300 bg-transparent text-foreground hover:bg-neutral-100 hover:-translate-y-0.5",
        ghost: "bg-transparent text-foreground hover:bg-neutral-100",
        white:
          "bg-white text-primary shadow-sm hover:bg-neutral-100 hover:-translate-y-0.5 hover:shadow-md",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10",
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
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
