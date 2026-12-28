"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
  group: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const groups = Array.from(new Set(items.map((i) => i.group)));

  let running = 0;

  return (
    <div className="space-y-10">
      {groups.map((group) => {
        const groupItems = items.filter((i) => i.group === group);
        return (
          <div key={group}>
            <h2 className="display-heading mb-4 text-xl text-ink">{group}</h2>
            <div className="divide-y divide-line rounded-card border border-line bg-canvas">
              {groupItems.map((item) => {
                const idx = running++;
                const open = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      onClick={() => setOpenIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink transition-colors hover:bg-neutral-100/70"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180 text-ink")} />
                    </button>
                    {open && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-ink-2">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
