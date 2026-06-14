"use client";

import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { authenticate } from "@/actions/auth";
import { Loader2, Lock, Mail, ArrowLeft, ShieldAlert } from "lucide-react";

export default function AdminLoginPage() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col justify-center items-center px-4 relative">
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back button */}
      <Link
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Site</span>
      </Link>

      <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-2xl relative z-10 glow-card">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-8 text-center">
          <div className="relative w-36 h-10">
            <Image
              src="/logo.png"
              alt="TrustView Security Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-wide uppercase">
              Control Panel
            </h1>
            <p className="text-xs text-muted mt-1">
              Sign in with your administrator credentials
            </p>
          </div>
        </div>

        {/* Form */}
        <form action={formAction} className="flex flex-col gap-5">
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs sm:text-sm font-medium flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Email field */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-muted" />
              </span>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="admin@trustviewsecurity.lk"
                disabled={isPending}
                className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 disabled:opacity-50"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-muted" />
              </span>
              <input
                type="password"
                id="password"
                name="password"
                required
                placeholder="••••••••"
                disabled={isPending}
                className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 disabled:opacity-50"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-primary/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Authorize Connection</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
