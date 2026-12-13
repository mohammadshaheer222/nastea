'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  LayoutGrid,
  Package,
  Sparkles,
  MessageSquareQuote,
  HelpCircle,
  FileText,
  Globe,
  Menu,
  X,
  Search,
  RotateCcw,
  Save,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Bell,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { api } from '@/lib/api';
import { useCmsStore } from '@/store/useCmsStore';
import { CmsContent, buildWhatsappUrl } from '@/data/defaultCmsContent';
import WhatsappIcon from '@/components/WhatsappIcon';
import {
  HeroBrandEditor,
  ProductsEditor,
  BenefitsReviewsFaqEditor,
  AboutEditor,
  WhatsappContactFooterEditor,
  SeoEditor,
  Field,
  INPUT_CLS,
} from '@/components/dashboard/DashboardEditors';

type TabKey =
  | 'overview'
  | 'hero'
  | 'products'
  | 'benefits'
  | 'reviews'
  | 'faqs'
  | 'about'
  | 'whatsapp'
  | 'seo';

const TAB_ITEMS: { key: TabKey; label: string; group: string }[] = [
  { key: 'overview', label: 'Overview', group: 'overview' },
  { key: 'hero', label: 'Hero & Navbar', group: 'content' },
  { key: 'products', label: 'Products', group: 'content' },
  { key: 'benefits', label: 'Benefits', group: 'content' },
  { key: 'reviews', label: 'Reviews', group: 'content' },
  { key: 'faqs', label: 'FAQ', group: 'content' },
  { key: 'about', label: 'About Hero', group: 'pages' },
  { key: 'whatsapp', label: 'WhatsApp & Footer', group: 'pages' },
  { key: 'seo', label: 'SEO & Schema', group: 'seo' },
];

export default function SecuredAdminDashboardPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState<{ name: string; email: string } | null>(
    null
  );

  const { content, loaded, saving, lastSavedAt, error, fetchCms, saveCms, resetCms } =
    useCmsStore();
  const [draft, setDraft] = useState<CmsContent>(content);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [contentGroupOpen, setContentGroupOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .get<{
        success: boolean;
        user?: { name: string; email: string; role: string };
      }>('/auth/me')
      .then((res) => {
        if (!active) return;
        if (res.data?.user?.role === 'admin') {
          setAdminUser({
            name: res.data.user.name,
            email: res.data.user.email,
          });
          setAuthChecking(false);
          fetchCms();
        } else {
          router.replace('/nastea-studio-9x4k/login');
        }
      })
      .catch(() => {
        if (active) {
          router.replace('/nastea-studio-9x4k/login');
        }
      });
    return () => {
      active = false;
    };
  }, [fetchCms, router]);

  useEffect(() => {
    if (loaded) {
      setDraft(content);
    }
  }, [content, loaded]);

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore
    }
    router.replace('/nastea-studio-9x4k/login');
  };

  if (authChecking) {
    return (
      <div className="min-h-screen w-full bg-[#F6F8FA] flex items-center justify-center p-4">
        <div className="rounded-2xl bg-white border border-slate-200 px-6 py-4 text-xs font-semibold text-slate-600 shadow-sm">
          Authenticating admin session...
        </div>
      </div>
    );
  }

  const hasChanges = JSON.stringify(draft) !== JSON.stringify(content);

  const handleSave = async () => {
    const ok = await saveCms(draft);
    setToast(
      ok
        ? 'All website changes saved and synced!'
        : 'Saved locally — verify admin session if API rejected update.'
    );
    setTimeout(() => setToast(null), 3200);
  };

  const handleReset = async () => {
    await resetCms();
    setToast('Restored default Nastea PDF & +91 70342 71777 settings.');
    setTimeout(() => setToast(null), 3200);
  };

  const selectTab = (key: TabKey) => {
    setActiveTab(key);
    setMobileNavOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
      <div className="h-14 px-5 border-b border-slate-100 flex items-center justify-between shrink-0">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src={draft.brand.logoUrl || '/images/nastea-logo.png'}
            alt={draft.brand.name}
            width={64}
            height={36}
            className="h-6 w-auto object-contain"
          />
          <div className="flex items-baseline gap-1">
            <span className="font-extrabold text-sm tracking-tight text-slate-900">
              {draft.brand.name.toUpperCase()}
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-slate-400">
              CMS
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="hidden ipad-land:flex p-1.5 rounded-2xl text-slate-400 hover:text-slate-700 cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Dashboard sidebar" className="flex-1 overflow-y-auto p-3.5 space-y-1.5">
        <button
          type="button"
          onClick={() => selectTab('overview')}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-[#16A34A] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <LayoutGrid className="w-4 h-4 shrink-0" />
          <span>Dashboard</span>
        </button>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setContentGroupOpen((o) => !o)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
              ['hero', 'products', 'benefits', 'reviews', 'faqs'].includes(activeTab)
                ? 'bg-[#16A34A] text-white shadow-sm'
                : 'bg-[#16A34A]/90 text-white'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Package className="w-4 h-4 shrink-0" />
              <span>Site Content</span>
            </span>
            {contentGroupOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {contentGroupOpen && (
            <div className="pl-3 space-y-0.5 pt-0.5">
              {[
                { key: 'hero' as TabKey, label: 'Hero & Navbar', icon: Sparkles },
                {
                  key: 'products' as TabKey,
                  label: 'Products',
                  icon: Package,
                  badge: draft.products.length,
                },
                { key: 'benefits' as TabKey, label: 'Benefits Pillars', icon: Sparkles },
                {
                  key: 'reviews' as TabKey,
                  label: 'Reviews',
                  icon: MessageSquareQuote,
                  badge: draft.reviews.length,
                },
                {
                  key: 'faqs' as TabKey,
                  label: 'FAQs',
                  icon: HelpCircle,
                  badge: draft.faqs.length,
                },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => selectTab(item.key)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => selectTab('about')}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'about'
              ? 'bg-slate-100 text-slate-900'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4 text-slate-400" />
          <span>About Hero & Story</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab('whatsapp')}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'whatsapp'
              ? 'bg-slate-100 text-slate-900'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <WhatsappIcon className="w-4 h-4 text-[#16A34A]" />
          <span>WhatsApp & Footer</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab('seo')}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'seo'
              ? 'bg-slate-100 text-slate-900'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Globe className="w-4 h-4 text-slate-400" />
          <span>SEO & Metadata</span>
        </button>
      </nav>

      {/* Bottom Profile Card with Logout */}
      <div className="p-3.5 border-t border-slate-100 shrink-0">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
              NT
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                {adminUser?.name || `${draft.brand.name} Admin`}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {adminUser?.email || 'Admin Session'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className="p-1.5 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  const currentTabMeta = TAB_ITEMS.find((t) => t.key === activeTab) || TAB_ITEMS[0];

  return (
    <div className="min-h-screen w-full bg-[#F6F8FA] text-slate-900 flex">
      <aside className="w-64 shrink-0 sticky top-0 h-screen ipad-land:hidden">
        {sidebarContent}
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 hidden ipad-land:flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="hidden ipad-land:flex p-2 rounded-2xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {draft.brand.name} Studio / {currentTabMeta.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {hasChanges ? (
              <span className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Unsaved
              </span>
            ) : (
              <span className="mob-land:hidden inline-flex items-center gap-1.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {lastSavedAt ? `Saved ${lastSavedAt}` : 'Synced'}
              </span>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center relative">
              <Bell className="w-4 h-4" />
              {hasChanges && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500" />
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto flex flex-col gap-5 pb-24">
          {toast && (
            <div className="rounded-2xl bg-[#02543F] text-[#FFE033] px-4 py-3 text-xs font-bold flex items-center justify-between shadow-md">
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="opacity-75 hover:opacity-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {error && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2.5 text-xs">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {currentTabMeta.label}
              </h1>
              <span className="rounded-2xl bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                {draft.products.length} Blends
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] transition-colors shadow-sm cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-2 flex flex-wrap items-center justify-between gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none max-w-full">
              {TAB_ITEMS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => selectTab(tab.key)}
                    className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-64 mob-land:w-full shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim() && activeTab === 'overview') {
                    setActiveTab('products');
                  }
                }}
                placeholder="Search products..."
                className="w-full h-9 rounded-2xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#16A34A] focus:bg-white"
              />
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-1 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      Active WhatsApp
                    </span>
                    <button
                      type="button"
                      onClick={() => selectTab('whatsapp')}
                      className="text-[11px] font-bold text-[#16A34A] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <Field label="Live WhatsApp Number">
                    <input
                      className={INPUT_CLS}
                      value={draft.contact.whatsappNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: {
                            ...draft.contact,
                            whatsappNumber: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                  <a
                    href={buildWhatsappUrl(
                      draft.contact.whatsappNumber,
                      `${draft.contact.whatsappMessagePrefix} Nastea Tea Powder.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#02543F] px-3 py-2 text-[11px] font-bold text-[#FFE033]"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5" />
                    <span>Verify WhatsApp Link</span>
                  </a>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                      Tea Products
                    </span>
                    <span className="rounded-2xl bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      {draft.products.length} Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Edit prices, 250g weights, jar images, descriptions, highlights, and brewing instructions.
                  </p>
                  <button
                    type="button"
                    onClick={() => selectTab('products')}
                    className="w-full rounded-2xl bg-slate-100 hover:bg-slate-200/70 py-2 text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                  >
                    Manage Products →
                  </button>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      Pages & Hero
                    </span>
                    <span className="rounded-2xl bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      5 Pages
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Update Home Hero, Navbar buttons, About Hero cards, Reviews ({draft.reviews.length}), and FAQs ({draft.faqs.length}).
                  </p>
                  <button
                    type="button"
                    onClick={() => selectTab('about')}
                    className="w-full rounded-2xl bg-slate-100 hover:bg-slate-200/70 py-2 text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                  >
                    Edit About Hero →
                  </button>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-purple-500" />
                      SEO & Schema
                    </span>
                    <span className="rounded-2xl bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                      Configured
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {draft.seo.metaTitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectTab('seo')}
                    className="w-full rounded-2xl bg-slate-100 hover:bg-slate-200/70 py-2 text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                  >
                    Configure SEO →
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">
                    Active Blends Snapshot
                  </h2>
                  <button
                    type="button"
                    onClick={() => selectTab('products')}
                    className="text-xs font-bold text-[#16A34A] hover:underline cursor-pointer"
                  >
                    Edit All Products
                  </button>
                </div>
                <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-1 gap-3">
                  {draft.products.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => selectTab('products')}
                      className="rounded-2xl border border-slate-200/90 p-4 flex flex-col gap-3 hover:border-[#16A34A]/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-12 rounded-2xl bg-[#F3F6F4] shrink-0 overflow-hidden">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="40px"
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {p.netWeight} · {p.price}
                          </p>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-indigo-50/80 px-2.5 py-1.5 text-[11px] font-medium text-indigo-700 flex items-center justify-between">
                        <span>WhatsApp Ready</span>
                        <span>★ {p.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <HeroBrandEditor draft={draft} onChange={setDraft} />
          )}
          {activeTab === 'products' && (
            <ProductsEditor
              draft={draft}
              searchQuery={searchQuery}
              onChange={setDraft}
            />
          )}
          {(activeTab === 'benefits' ||
            activeTab === 'reviews' ||
            activeTab === 'faqs') && (
            <BenefitsReviewsFaqEditor
              section={activeTab}
              draft={draft}
              onChange={setDraft}
            />
          )}
          {activeTab === 'about' && (
            <AboutEditor draft={draft} onChange={setDraft} />
          )}
          {activeTab === 'whatsapp' && (
            <WhatsappContactFooterEditor draft={draft} onChange={setDraft} />
          )}
          {activeTab === 'seo' && <SeoEditor draft={draft} onChange={setDraft} />}
        </div>

        {hasChanges && (
          <div className="fixed bottom-4 left-4 right-4 z-40 hidden ipad-land:flex">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="w-full h-12 rounded-2xl bg-[#16A34A] text-white text-xs font-extrabold uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Changes to Live Website'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
