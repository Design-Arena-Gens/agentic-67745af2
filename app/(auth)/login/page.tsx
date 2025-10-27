"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="grid gap-10 p-8 md:grid-cols-2 md:p-12">
      <div className="hidden flex-col justify-between rounded-2xl bg-slate-900 p-8 text-white md:flex">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-200">Welcome back</p>
          <h1 className="text-3xl font-semibold">PaySure Workspace</h1>
          <p className="text-sm text-brand-50/80">
            Manage accounts, guarantee payments, and run legal escalations from one AI-assisted hub.
          </p>
        </div>
        <div className="space-y-3 text-xs text-brand-50/60">
          <p>Security controls · 2FA · RBAC · Audit logs</p>
          <p>Need a new account? <Link href="/signup" className="text-brand-200">Sign up</Link></p>
        </div>
      </div>
      <div className="p-4 md:p-0">
        <form
          className="space-y-6"
          onSubmit={event => {
            event.preventDefault();
            setLoading(true);
            setTimeout(() => {
              window.location.href = "/app";
            }, 600);
          }}
        >
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Login</h2>
            <p className="mt-2 text-sm text-slate-600">Access your PaySure dashboard</p>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Work Email
            <input type="email" required className="mt-2 w-full" placeholder="finance@company.com" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input type="password" required className="mt-2 w-full" placeholder="••••••••" />
          </label>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300" /> Remember me
            </label>
            <button type="button" className="text-brand-600">Forgot password?</button>
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500"
          >
            {loading ? "Redirecting…" : "Login"}
          </button>
          <p className="text-xs text-slate-500">
            By continuing you agree to the Terms of Service and Privacy Policy.
          </p>
        </form>
      </div>
    </div>
  );
}
