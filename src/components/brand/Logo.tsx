import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type Mark = "window" | "dovetail" | "route";

/**
 * Three story-led marks. Switch the live one in src/lib/site.ts → logoMark.
 * - window   : Newari tikijhyal lattice window — "A window to the world"
 * - dovetail : The strongest joint in woodworking — "Built to hold"
 * - route    : A G drawn as a journey ending at a star — "The world, delivered home"
 */
export function LogoMark({ mark = site.logoMark, className, small = false }: { mark?: Mark; className?: string; small?: boolean }) {
  const common = { viewBox: "0 0 64 64", className: cn("shrink-0", className), "aria-hidden": true, focusable: false } as const;

  if (mark === "dovetail") {
    return (
      <svg {...common}>
        <defs>
          <clipPath id="gtc-sq">
            <rect x="4" y="4" width="56" height="56" rx="9" />
          </clipPath>
        </defs>
        <g clipPath="url(#gtc-sq)">
          <path fill="currentColor" d="M0 0 H64 V24 H42 L47 44 H17 L22 24 H0 Z" />
          <path fill="currentColor" opacity=".55" d="M0 27.5 H19.2 L13.4 47.5 H50.6 L44.8 27.5 H64 V64 H0 Z" />
        </g>
      </svg>
    );
  }

  if (mark === "route") {
    return (
      <svg {...common}>
        <path d="M47.5 15.5 A22 22 0 1 0 54 32 H34" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path fill="var(--color-brass)" d="M51 3 L53.2 10.8 L61 13 L53.2 15.2 L51 23 L48.8 15.2 L41 13 L48.8 10.8 Z" />
      </svg>
    );
  }

  // window
  if (small) {
    return (
      <svg {...common}>
        <defs>
          <clipPath id="gtc-pane-s">
            <rect x="19" y="16" width="26" height="32" />
          </clipPath>
        </defs>
        <rect x="3" y="8" width="58" height="7" rx="1.5" fill="currentColor" />
        <rect x="3" y="49" width="58" height="7" rx="1.5" fill="currentColor" />
        <rect x="11" y="15" width="7" height="34" fill="currentColor" />
        <rect x="46" y="15" width="7" height="34" fill="currentColor" />
        <g clipPath="url(#gtc-pane-s)" stroke="currentColor" strokeWidth="3.4" fill="none">
          <path d="M6 16 L38 48 M19 16 L51 48 M-7 16 L25 48 M58 16 L26 48 M45 16 L13 48 M71 16 L39 48" />
        </g>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <defs>
        <clipPath id="gtc-pane">
          <rect x="18" y="15" width="28" height="34" />
        </clipPath>
      </defs>
      <rect x="4" y="9" width="56" height="5" rx="1.2" fill="currentColor" />
      <rect x="4" y="50" width="56" height="5" rx="1.2" fill="currentColor" />
      <rect x="12" y="14" width="5" height="36" fill="currentColor" />
      <rect x="47" y="14" width="5" height="36" fill="currentColor" />
      <g clipPath="url(#gtc-pane)" stroke="currentColor" strokeWidth="2.2" fill="none">
        <path d="M4 15 L38 49 M4 26 L27 49 M4 37 L16 49 M10 15 L44 49 M21 15 L52 46 M32 15 L52 35 M43 15 L52 24" />
        <path d="M60 15 L26 49 M60 26 L37 49 M60 37 L48 49 M54 15 L20 49 M43 15 L12 46 M32 15 L12 35 M21 15 L12 24" />
      </g>
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={cn("h-9 w-9", tone === "dark" ? "text-rust" : "text-brass")} />
      <span className="flex flex-col leading-none">
        <span className={cn("serif-soft text-[1.2rem] font-medium tracking-[-0.01em]", tone === "dark" ? "text-ink" : "text-cream")}>
          Global Trade Concern
        </span>
        <span className={cn("mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.32em]", tone === "dark" ? "text-muted" : "text-cream/70")}>
          Furniture · Kathmandu
        </span>
      </span>
    </span>
  );
}
