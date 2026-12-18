import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Confident retail button geometry with tactile hover lift & elevation */
export const buttonStyles = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-ctrl font-medium transition-all duration-250 ease-out-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-out-soft hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        primary: "bg-cta text-white hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)]",
        accent: "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)]",
        dark: "bg-ink text-white hover:bg-accent-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)]",
        outline: "border border-ink/25 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white hover:shadow-[0_10px_22px_-12px_rgb(8_20_36/0.35)]",
        highlight: "bg-highlight text-ink font-semibold hover:bg-[#d7b46e] hover:shadow-[0_12px_26px_-10px_rgb(201_164_92/0.5)]",
        light: "bg-white text-ink hover:bg-surface hover:shadow-[0_12px_26px_-10px_rgb(0_0_0/0.4)]",
        ghostLight: "border border-white/40 bg-white/10 text-white backdrop-blur-xs hover:border-white hover:bg-white/20",
        link: "rounded-none px-0 text-ink underline-offset-4 hover:translate-y-0 hover:underline",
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
