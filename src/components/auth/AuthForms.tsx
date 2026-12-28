"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { PasswordInput } from "@/components/ui/PasswordInput";
import type { AuthUser } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAuth, useToast } from "@/store";

/* ── Shared Full-Viewport 50/50 Split-Screen Auth Shell ─── */

interface AuthSplitShellProps {
  imageSrc: string;
  imageAlt: string;
  visualTitle: string;
  visualSubtitle: string;
  maxWidthClass?: string;
  children: ReactNode;
}

function AuthSplitShell({
  imageSrc,
  imageAlt,
  visualTitle,
  visualSubtitle,
  maxWidthClass = "max-w-[380px]",
  children,
}: AuthSplitShellProps) {
  return (
    <div className="grid min-h-svh w-full bg-canvas lg:grid-cols-2">
      {/* Left 50%: Crisp Un-tinted Full-Bleed Photo + Frosted Blur on Lower Text Only */}
      <aside className="relative hidden overflow-hidden bg-chrome text-white lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-between">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <Link href="/" className="group inline-flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded-[5px] bg-white px-2 py-1.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
              <Image
                src="/images/gtc-logo.jpeg"
                alt="Global Trade Concern Pvt. Ltd. logo"
                width={42}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </span>
            <span className="display-heading text-sm font-semibold tracking-[0.14em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              GLOBAL TRADE CONCERN
            </span>
          </Link>
        </div>

        {/* Smooth feathered blur & contrast fade at bottom only — zero sharp edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/65 via-black/30 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black_52%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_top,black_52%,transparent_100%)]"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <h2 className="display-heading max-w-md text-3xl font-medium leading-[1.15] tracking-tight text-white xl:text-[2.25rem]">
            {visualTitle}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">{visualSubtitle}</p>
        </div>
      </aside>

      {/* Right 50%: Serene Pure-White Form Panel */}
      <div className="relative flex min-h-svh flex-col justify-center bg-canvas px-6 py-16 sm:px-10 md:px-14">
        <Link
          href="/"
          className="group absolute left-6 top-6 inline-flex items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink sm:left-10 sm:top-8"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back</span>
        </Link>

        <div className={cn("mx-auto w-full", maxWidthClass)}>
          {/* Mobile / Tablet brand lockup */}
          <Link href="/" className="mb-8 inline-flex items-center gap-2.5 lg:hidden">
            <Image
              src="/images/gtc-logo.jpeg"
              alt="Global Trade Concern Pvt. Ltd."
              width={40}
              height={32}
              className="h-8 w-auto object-contain"
            />
            <span className="display-heading text-xs font-semibold tracking-[0.14em] text-ink">
              GLOBAL TRADE CONCERN
            </span>
          </Link>

          {children}
        </div>
      </div>
    </div>
  );
}

/* ── Helper: Password Strength Meter ────────────────────── */

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "bg-line" };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score: 1, label: "Weak", color: "bg-red-500" };
  if (score === 2) return { score: 2, label: "Fair", color: "bg-amber-500" };
  if (score === 3) return { score: 3, label: "Good", color: "bg-accent-mid" };
  return { score: 4, label: "Strong", color: "bg-emerald-600" };
}

/* ── Sign In / Log In (Customer B2B + GTC Staff) ────────── */

const loginSchema = z.object({
  identifier: z.string().min(3, "Enter your email address or phone number"),
  password: z.string().min(4, "Enter your password"),
  rememberMe: z.boolean().optional(),
});

type LoginValues = z.infer<typeof loginSchema>;

function safeNextUrl(next: string | null): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export function LoginClient({ defaultPortal = "client" }: { defaultPortal?: "client" | "staff" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = safeNextUrl(searchParams.get("next"));
  const portal = defaultPortal;
  const [serverError, setServerError] = useState<string | null>(null);
  const login = useAuth((s) => s.login);
  const showToast = useToast((s) => s.show);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = (vals: LoginValues) => {
    setServerError(null);
    const res = login(vals.identifier, vals.password, portal === "staff" ? "staff" : "any");
    if (!res.ok) {
      setServerError(res.error ?? "Sign in failed.");
      return;
    }
    const signedInIsStaff = res.user?.role === "admin" || res.user?.role === "staff";
    showToast(`Signed in as ${res.user?.name}`);
    router.push(signedInIsStaff ? "/admin" : nextUrl ?? "/account");
  };

  return (
    <AuthSplitShell
      imageSrc={portal === "staff" ? "/images/stock/sector-bank.jpg" : "/images/stock/cta-business.jpg"}
      imageAlt="Global Trade Concern commercial corporate workspace"
      visualTitle={portal === "staff" ? "Operations, Quotes & Dispatch Control." : "Built for Nepal's Commercial Workspaces."}
      visualSubtitle={
        portal === "staff"
          ? "Manage customer quote requests, repair visits, stock, and office orders in one place."
          : "Authorized Godrej safes, Chandi & KKS steel daraz, office chairs, and on-site repair service."
      }
    >
      <h1 className="display-heading text-[1.75rem] font-semibold tracking-tight text-ink">
        {portal === "staff" ? "Staff Sign In" : "Sign in"}
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        {portal === "staff"
          ? "Enter your staff email and password."
          : "Enter your email and password to sign in."}
      </p>

      {serverError && (
        <div role="alert" className="mt-5 rounded-ctrl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-id" className="block text-xs font-medium text-ink">
            {portal === "staff" ? "Staff Email" : "Email or Phone"}
          </label>
          <input
            id="login-id"
            autoComplete="username"
            {...register("identifier")}
            placeholder={portal === "staff" ? "admin123@example.com.np" : "customer123@example.com.np"}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-muted/70 focus:border-cta focus:outline-none"
          />
          {errors.identifier && <p className="mt-1 text-xs text-red-700">{errors.identifier.message}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-pw" className="block text-xs font-medium text-ink">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-medium text-ink hover:underline">
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-pw"
            autoComplete="current-password"
            {...register("password")}
            placeholder="••••••••"
          />
          {errors.password && <p className="mt-1 text-xs text-red-700">{errors.password.message}</p>}
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-2 select-none">
          <input type="checkbox" {...register("rememberMe")} className="h-4 w-4 rounded border-line accent-cta" />
          <span>Remember me</span>
        </label>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center rounded-ctrl bg-cta text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
        >
          {portal === "staff" ? "Log In" : "Sign In"}
        </button>
      </form>

      {portal === "client" && (
        <p className="mt-6 text-center text-xs text-muted">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-ink underline-offset-4 hover:underline">
            Sign up
          </Link>
        </p>
      )}
    </AuthSplitShell>
  );
}

/* ── Sign Up / Create Account (Corporate B2B + Individual) ─ */

const registerSchema = z
  .object({
    accountType: z.enum(["corporate", "customer"]),
    name: z.string().min(2, "Enter your full name"),
    companyName: z.string().optional(),
    organizationType: z
      .enum(["Corporate Office", "Bank / Cooperative", "Government / NGO", "Hospital / Clinic", "Individual"])
      .optional(),
    panVat: z.string().optional(),
    phone: z.string().min(7, "Enter a valid phone number"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
    acceptTerms: z.boolean().refine((v) => v, { message: "Please accept the Terms & Privacy Policy" }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((d) => d.accountType !== "corporate" || (d.companyName && d.companyName.trim().length >= 2), {
    message: "Enter your company or organization name",
    path: ["companyName"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = safeNextUrl(searchParams.get("next"));
  const [serverError, setServerError] = useState<string | null>(null);
  const registerUser = useAuth((s) => s.register);
  const showToast = useToast((s) => s.show);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      accountType: "corporate",
      organizationType: "Corporate Office",
      acceptTerms: false,
    },
  });

  const accountType = useWatch({ control, name: "accountType" });
  const passwordValue = useWatch({ control, name: "password" }) ?? "";
  const strength = getPasswordStrength(passwordValue);

  const onSubmit = (vals: RegisterValues) => {
    setServerError(null);
    const res = registerUser({
      name: vals.name,
      email: vals.email,
      phone: vals.phone,
      password: vals.password,
      accountType: vals.accountType,
      companyName: vals.accountType === "corporate" ? vals.companyName : undefined,
      panVat: vals.accountType === "corporate" ? vals.panVat : undefined,
      organizationType: (vals.accountType === "corporate" ? vals.organizationType : "Individual") as AuthUser["organizationType"],
    });
    if (!res.ok) {
      setServerError(res.error ?? "Could not create account.");
      return;
    }
    showToast(`Welcome, ${res.user?.name}! Your account is ready.`);
    router.push(nextUrl ?? "/account");
  };

  return (
    <AuthSplitShell
      imageSrc="/images/stock/sector-corporate.jpg"
      imageAlt="Modern corporate workspace furnished by Global Trade Concern"
      visualTitle="Easy Ordering for Offices & Businesses."
      visualSubtitle="Create an account to save your company details, get VAT bills faster, and track orders or repairs."
      maxWidthClass="max-w-[430px]"
    >
      <h1 className="display-heading text-[1.75rem] font-semibold tracking-tight text-ink">
        Create account
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        Sign up for your office, business, or personal use.
      </p>

      {/* Clean minimal underline account type switch */}
      <div className="mt-6 flex gap-6 border-b border-line" role="tablist" aria-label="Account type">
        <button
          type="button"
          role="tab"
          aria-selected={accountType === "corporate"}
          onClick={() => setValue("accountType", "corporate")}
          className={cn(
            "-mb-px border-b-2 pb-2.5 text-xs font-semibold transition-colors",
            accountType === "corporate" ? "border-cta text-ink" : "border-transparent text-muted hover:text-ink",
          )}
        >
          Business / Office
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={accountType === "customer"}
          onClick={() => setValue("accountType", "customer")}
          className={cn(
            "-mb-px border-b-2 pb-2.5 text-xs font-semibold transition-colors",
            accountType === "customer" ? "border-cta text-ink" : "border-transparent text-muted hover:text-ink",
          )}
        >
          Individual
        </button>
      </div>

      {serverError && (
        <div role="alert" className="mt-4 rounded-ctrl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-name" className="block text-xs font-medium text-ink">
            Full Name
          </label>
          <input
            id="reg-name"
            autoComplete="name"
            {...register("name")}
            placeholder="Hari Bahadur Shrestha"
            className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="reg-phone" className="block text-xs font-medium text-ink">
            Phone / WhatsApp
          </label>
          <input
            id="reg-phone"
            autoComplete="tel"
            {...register("phone")}
            placeholder="+977 98XXXXXXXX"
            className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        {accountType === "corporate" && (
          <>
            <div>
              <label htmlFor="reg-company" className="block text-xs font-medium text-ink">
                Company / Organization
              </label>
              <input
                id="reg-company"
                autoComplete="organization"
                {...register("companyName")}
                placeholder="Your company or office name"
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
              />
              {errors.companyName && <p className="mt-1 text-xs text-red-700">{errors.companyName.message}</p>}
            </div>

            <div>
              <label htmlFor="reg-org-type" className="block text-xs font-medium text-ink">
                Sector
              </label>
              <select
                id="reg-org-type"
                {...register("organizationType")}
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
              >
                <option>Corporate Office</option>
                <option>Bank / Cooperative</option>
                <option>Government / NGO</option>
                <option>Hospital / Clinic</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="reg-pan" className="block text-xs font-medium text-ink">
                PAN / VAT Number <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="reg-pan"
                {...register("panVat")}
                placeholder="9-digit PAN / VAT number"
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
              />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="reg-email" className="block text-xs font-medium text-ink">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@company.com.np"
            className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="reg-pw" className="block text-xs font-medium text-ink">
            Password
          </label>
          <PasswordInput
            id="reg-pw"
            compact
            autoComplete="new-password"
            {...register("password")}
            placeholder="Min. 6 characters"
          />
          {passwordValue.length > 0 && (
            <div className="mt-1.5 flex items-center gap-2">
              <div className="grid flex-1 grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn("h-1 rounded-full transition-colors", step <= strength.score ? strength.color : "bg-line")}
                  />
                ))}
              </div>
              <span className="text-[0.68rem] font-medium text-muted">{strength.label}</span>
            </div>
          )}
          {errors.password && <p className="mt-1 text-xs text-red-700">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="reg-pw2" className="block text-xs font-medium text-ink">
            Confirm Password
          </label>
          <PasswordInput
            id="reg-pw2"
            compact
            autoComplete="new-password"
            {...register("confirmPassword")}
            placeholder="Re-enter password"
          />
          {errors.confirmPassword && <p className="mt-1 text-xs text-red-700">{errors.confirmPassword.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2 text-xs text-muted select-none">
            <input type="checkbox" {...register("acceptTerms")} className="mt-0.5 h-4 w-4 rounded border-line accent-cta" />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="font-medium text-ink underline underline-offset-2">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-medium text-ink underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && <p className="mt-1 text-xs text-red-700">{errors.acceptTerms.message}</p>}
        </div>

        <div className="pt-1 sm:col-span-2">
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-ctrl bg-cta text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
          >
            Create Account
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthSplitShell>
  );
}

/* ── Forgot Password (3-Step Recovery Flow) ─────────────── */

const requestResetSchema = z.object({
  identifier: z.string().min(3, "Enter your registered email address or phone number"),
});

const completeResetSchema = z
  .object({
    code: z.string().length(6, "Enter the 6-digit verification code"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your new password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RequestResetValues = z.infer<typeof requestResetSchema>;
type CompleteResetValues = z.infer<typeof completeResetSchema>;

function generateOtpCode(): string {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(100000 + (buf[0] % 900000));
}

export function ForgotPasswordClient() {
  const [step, setStep] = useState<"request" | "verify" | "done">("request");
  const [targetId, setTargetId] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const hasAccount = useAuth((s) => s.hasAccount);
  const resetPassword = useAuth((s) => s.resetPassword);
  const showToast = useToast((s) => s.show);

  const reqForm = useForm<RequestResetValues>({ resolver: zodResolver(requestResetSchema) });
  const verifyForm = useForm<CompleteResetValues>({ resolver: zodResolver(completeResetSchema) });

  const issueCode = (identifier: string) => {
    const code = generateOtpCode();
    setTargetId(identifier.trim());
    setDemoCode(code);
    setStep("verify");
    setServerError(null);
    showToast(`Verification code sent to ${identifier.trim()}`);
  };

  const onRequest = (vals: RequestResetValues) => {
    setServerError(null);
    if (!hasAccount(vals.identifier)) {
      setServerError("No account matches that email or phone number.");
      return;
    }
    issueCode(vals.identifier);
  };

  const onComplete = (vals: CompleteResetValues) => {
    setServerError(null);
    if (vals.code.trim() !== demoCode) {
      setServerError("Invalid verification code. Please try again.");
      return;
    }
    const res = resetPassword(targetId, vals.newPassword);
    if (!res.ok) {
      setServerError(res.error ?? "Unable to update password.");
      return;
    }
    setStep("done");
    showToast("Password updated. You can sign in now.");
  };

  return (
    <AuthSplitShell
      imageSrc="/images/stock/sector-bank.jpg"
      imageAlt="Global Trade Concern secure corporate client access"
      visualTitle="Reset Your Password Easily."
      visualSubtitle="Get back into your account in less than a minute using your email or phone number."
    >
      {step === "request" && (
        <>
          <h1 className="display-heading text-[1.75rem] font-semibold tracking-tight text-ink">
            Forgot password
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Enter your email or phone number and we&apos;ll send a 6-digit verification code.
          </p>

          {serverError && (
            <div role="alert" className="mt-5 rounded-ctrl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {serverError}
            </div>
          )}

          <form onSubmit={reqForm.handleSubmit(onRequest)} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reset-id" className="block text-xs font-medium text-ink">
                Email or Phone
              </label>
              <input
                id="reset-id"
                autoComplete="username"
                {...reqForm.register("identifier")}
                placeholder="you@company.com.np"
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-cta focus:outline-none"
              />
              {reqForm.formState.errors.identifier && (
                <p className="mt-1 text-xs text-red-700">{reqForm.formState.errors.identifier.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center rounded-ctrl bg-cta text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
            >
              Send Verification Code
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted">
            Remembered your password?{" "}
            <Link href="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </>
      )}

      {step === "verify" && (
        <>
          <h1 className="display-heading text-[1.75rem] font-semibold tracking-tight text-ink">
            Reset password
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Enter the 6-digit code sent to <span className="font-medium text-ink">{targetId}</span>.
          </p>

          <div className="mt-4 flex items-center justify-between rounded-ctrl border border-line bg-surface px-3.5 py-2 text-xs text-ink-2">
            <span>Verification code</span>
            <span className="font-mono text-sm font-semibold tracking-[0.2em] text-ink">{demoCode}</span>
          </div>

          {serverError && (
            <div role="alert" className="mt-4 rounded-ctrl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {serverError}
            </div>
          )}

          <form onSubmit={verifyForm.handleSubmit(onComplete)} className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="reset-code" className="block text-xs font-medium text-ink">
                  6-Digit Code
                </label>
                <button
                  type="button"
                  onClick={() => issueCode(targetId)}
                  className="text-xs font-medium text-ink hover:underline"
                >
                  Resend
                </button>
              </div>
              <input
                id="reset-code"
                inputMode="numeric"
                maxLength={6}
                {...verifyForm.register("code")}
                placeholder="000000"
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-white px-3.5 font-mono text-base tracking-[0.3em] text-ink focus:border-cta focus:outline-none"
              />
              {verifyForm.formState.errors.code && (
                <p className="mt-1 text-xs text-red-700">{verifyForm.formState.errors.code.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="reset-new-pw" className="block text-xs font-medium text-ink">
                New Password
              </label>
              <PasswordInput
                id="reset-new-pw"
                autoComplete="new-password"
                {...verifyForm.register("newPassword")}
                placeholder="Min. 6 characters"
              />
              {verifyForm.formState.errors.newPassword && (
                <p className="mt-1 text-xs text-red-700">{verifyForm.formState.errors.newPassword.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="reset-confirm-pw" className="block text-xs font-medium text-ink">
                Confirm New Password
              </label>
              <PasswordInput
                id="reset-confirm-pw"
                autoComplete="new-password"
                {...verifyForm.register("confirmPassword")}
                placeholder="Re-enter new password"
              />
              {verifyForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-700">{verifyForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center rounded-ctrl bg-cta text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
            >
              Reset Password
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setStep("request");
              setServerError(null);
            }}
            className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Change email or phone
          </button>
        </>
      )}

      {step === "done" && (
        <div>
          <CheckCircle2 className="h-9 w-9 text-emerald-600" />
          <h1 className="display-heading mt-4 text-[1.75rem] font-semibold tracking-tight text-ink">
            Password updated
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            You can now sign in to <span className="font-medium text-ink">{targetId}</span> with your new password.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-ctrl bg-cta text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
          >
            Back to Sign In
          </Link>
        </div>
      )}
    </AuthSplitShell>
  );
}
