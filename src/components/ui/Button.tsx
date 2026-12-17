import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-rust text-cream hover:bg-rust-2 shadow-[0_10px_30px_-12px_rgb(126_52_32/0.6)]",
        dark: "bg-ink text-cream hover:bg-espresso",
        outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
        light: "bg-cream text-ink hover:bg-white",
        ghostLight: "border border-cream/40 text-cream hover:bg-cream hover:text-ink",
        link: "rounded-none px-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-8 text-base",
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
