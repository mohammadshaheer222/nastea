'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Lock, ArrowRight } from 'lucide-react';
import { api, getErrorMessage } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    api
      .get<{ success: boolean; user?: { role?: string } }>('/auth/me')
      .then((res) => {
        if (mounted && res.data?.user?.role === 'admin') {
          router.replace('/nastea-studio-9x4k');
        }
      })
      .catch(() => {
        // not signed in
      })
      .finally(() => {
        if (mounted) setChecking(false);
      });
    return () => {
      mounted = false;
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await api.post<{
        success: boolean;
        user?: { role?: string };
      }>('/auth/login', { email, password });

      if (res.data?.user?.role !== 'admin') {
        setErrorMsg('Access denied. Admin privileges are required.');
        setLoading(false);
        return;
      }

      router.replace('/nastea-studio-9x4k');
    } catch (err) {
      setErrorMsg(getErrorMessage(err, 'Invalid admin credentials.'));
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen w-full bg-[#F6F8FA] flex items-center justify-center p-4">
        <div className="rounded-2xl bg-white border border-slate-200 px-6 py-4 text-xs font-semibold text-slate-600">
          Verifying session...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F6F8FA] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="rounded-2xl bg-[#F3F6F4] px-5 py-3">
            <Image
              src="/images/nastea-logo.png"
              alt="Nastea"
              width={110}
              height={60}
              priority
              className="h-10 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-1.5 rounded-2xl bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Portal Access</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">
            Sign in to Nastea CMS
          </h1>
          <p className="text-xs text-slate-500">
            Authorized administrators only. Enter your credentials to manage site content, products, WhatsApp number, and SEO.
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-slate-700">
              Admin Email
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nastea.in"
              className="min-h-[44px] w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#16A34A] focus:bg-white focus:ring-2 focus:ring-[#16A34A]/15"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-slate-700">
              Password
            </span>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="min-h-[44px] w-full rounded-2xl border border-slate-200 bg-slate-50/70 pl-4 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#16A34A] focus:bg-white focus:ring-2 focus:ring-[#16A34A]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[46px] mt-1 w-full rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            <span>{loading ? 'Signing In...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 border-t border-slate-100 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 hover:text-[#02543F] transition-colors"
          >
            ← Return to Public Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
