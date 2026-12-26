import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

import {
  cva,
  type VariantProps,
} from "class-variance-authority";

import { Magnetic } from "@/components/animations/magnetic";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  [
    "group",
    "relative",
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-4",
    "overflow-hidden",
    "rounded-full",
    "font-medium",
    "transition-colors",
    "duration-300",
    "whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-foreground",
          "text-background",
          "hover:bg-accent",
          "hover:text-background",
        ],

        secondary: [
          "border",
          "border-border-strong",
          "text-foreground",
          "hover:border-foreground",
          "hover:bg-foreground",
          "hover:text-background",
        ],

        accent: [
          "bg-accent",
          "text-background",
          "hover:bg-accent-hover",
        ],

        ghost: [
          "bg-transparent",
          "text-foreground",
          "hover:text-accent",
        ],
      },

      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-13 px-7 text-sm",
        lg: "h-16 px-9 text-base",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  magnetic?: boolean;
  strength?: number;
  showArrow?: boolean;
}

export function Button({
  children,
  className,
  variant,
  size,
  magnetic = true,
  strength = 0.2,
  showArrow = true,
  ...props
}: ButtonProps) {
  const element = (
    <a
      className={cn(
        buttonVariants({
          variant,
          size,
        }),
        className
      )}
      {...props}
    >
      <span>{children}</span>

      {showArrow && (
        <ArrowUpRight
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
            motion-reduce:transform-none
          "
        />
      )}
    </a>
  );

  if (!magnetic) {
    return element;
  }

  return (
    <Magnetic strength={strength}>
      {element}
    </Magnetic>
  );
}