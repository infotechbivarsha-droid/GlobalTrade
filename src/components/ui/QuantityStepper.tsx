"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: { wrap: "", btn: "p-1.5", icon: "h-3.5 w-3.5", input: "w-12 py-1 text-xs" },
  md: { wrap: "h-9", btn: "grid h-full w-9 place-items-center", icon: "h-3.5 w-3.5", input: "h-full w-14 text-xs" },
  lg: { wrap: "h-12 bg-canvas", btn: "grid h-full w-10 place-items-center", icon: "h-4 w-4", input: "h-full w-14 text-sm" },
} as const;

/** Reusable editable bulk quantity stepper (- / direct numeric input / +) */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 9999,
  label = "Quantity",
  size = "md",
  className,
}: QuantityStepperProps) {
  const s = SIZE_CLASSES[size];
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.floor(n)));

  return (
    <div className={cn("inline-flex items-center rounded-ctrl border border-line", s.wrap, className)}>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min - 1 < 0 ? 0 : min, value - 1))}
        className={cn("text-ink transition-colors hover:bg-neutral-100", s.btn)}
      >
        <Minus className={s.icon} />
      </button>
      <input
        type="number"
        min={Math.max(1, min)}
        max={max}
        aria-label={label}
        value={value}
        onChange={(e) => {
          const parsed = Number.parseInt(e.target.value, 10);
          if (Number.isFinite(parsed) && parsed >= 1) onChange(clamp(parsed));
        }}
        className={cn(
          "border-x border-line/60 bg-transparent text-center font-semibold tabular-nums text-ink focus:bg-white focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
          s.input,
        )}
      />
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(clamp(value + 1))}
        className={cn("text-ink transition-colors hover:bg-neutral-100", s.btn)}
      >
        <Plus className={s.icon} />
      </button>
    </div>
  );
}
