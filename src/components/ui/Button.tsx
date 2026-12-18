import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Sharp, confident retail button geometry (6px radius) */
export const buttonStyles = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-ctrl font-medium transition-[background-color,color,border-color,transform] duration-200 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-cta text-white hover:bg-cta-hover",
        accent: "bg-accent text-white hover:bg-accent-hover",
        dark: "bg-ink text-white hover:bg-ink/85",
        outline: "border border-ink/25 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white",
        light: "bg-white text-ink hover:bg-surface",
        ghostLight: "border border-white/45 text-white hover:bg-white hover:text-ink",
        link: "rounded-none px-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonStyles>;

export function Button({ className, variant, size, ...props }: ComponentProps<"button"> & Variants) {
  return <button className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ className, variant, size, ...props }: ComponentProps<typeof Link> & Variants) {
  return <Link className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}
