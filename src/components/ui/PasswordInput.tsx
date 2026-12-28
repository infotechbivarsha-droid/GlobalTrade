"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends Omit<ComponentProps<"input">, "type"> {
  compact?: boolean;
}

/** Reusable password field with accessible show/hide visibility toggle */
export function PasswordInput({ className, compact = false, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative mt-1.5">
      <input
        type={visible ? "text" : "password"}
        className={cn(
          "w-full rounded-ctrl border border-line bg-white pl-3.5 text-sm text-ink transition-colors placeholder:text-muted/70 focus:border-cta focus:outline-none",
          compact ? "h-10.5 pr-10" : "h-11 pr-11",
          className,
        )}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className={cn(
          "absolute top-1/2 grid -translate-y-1/2 place-items-center rounded text-muted hover:text-ink",
          compact ? "right-1.5 h-7 w-7" : "right-2 h-8 w-8",
        )}
      >
        {visible ? (
          <EyeOff className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        ) : (
          <Eye className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        )}
      </button>
    </div>
  );
}
