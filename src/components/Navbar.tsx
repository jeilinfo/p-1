import { useState } from 'react';
import { Menu, Phone, X, Sparkles } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface NavbarProps {
  onOpenConsult: () => void;
}

const NAV_LINKS = [
  { label: '교육과정', href: '#courses' },
  { label: '국비지원 안내', href: '#funding' },
  { label: '공지 · Q&A · 채용', href: '#community' },
  { label: '학원소개 · 오시는길', href: '#location' },
];

export function Navbar({ onOpenConsult }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-700 text-white shadow-sm shadow-blue-700/20 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2 8.5l10 5.5 10-5.5L12 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 11.5v5.5c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-5.5" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                {ACADEMY_INFO.name}
              </span>
              <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 sm:inline-block">
                제동 1476호
              </span>
            </div>
            <p className="font-display text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              {ACADEMY_INFO.engName} · 대전 은행동
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="주 메뉴" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={ACADEMY_INFO.telHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Phone className="h-4 w-4 text-blue-600" />
            <span>{ACADEMY_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={onOpenConsult}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-blue-700/20 transition-all hover:bg-blue-800 active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>무료 상담신청</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={ACADEMY_INFO.telHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2.5 text-sm font-bold text-slate-700"
            >
              <Phone className="h-4 w-4 text-blue-600" />
              전화상담
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsult();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-700 py-2.5 text-sm font-bold text-white"
            >
              무료 상담신청
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
