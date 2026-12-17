import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext.tsx';
import type { MainSection, RouteState } from '../types/portal.ts';

interface LayoutProps {
  route: RouteState;
  onNavigate: (next: RouteState) => void;
  toast: { message: string; tone?: 'info' | 'error' } | null;
  onDismissToast: () => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: MainSection; label: string }> = [
  { id: 'updates', label: 'Updates' },
  { id: 'academics', label: 'Academics' },
  { id: 'institutions', label: 'Universities' },
  { id: 'support', label: 'Services' },
  { id: 'tools', label: 'Tools & RTI' },
];

export function Layout({
  route,
  onNavigate,
  toast,
  onDismissToast,
  children,
}: LayoutProps) {
  const { user, authReady } = useFirebase();
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (section: MainSection, subTab?: string) => {
    setMobileOpen(false);
    onNavigate({ section, subTab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const portalLabel = authReady && user ? 'Dashboard' : 'Student Portal';

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1C1B18]">
      {/* Mithila heritage four-stripe top border */}
      <div
        className="h-1.5 w-full"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #B91C1C 0 18px, #B45309 18px 36px, #0F766E 36px 54px, #1E3A8A 54px 72px)',
        }}
        aria-hidden="true"
      />

      {/* Strict 3-zone single-row header */}
      <header className="sticky top-0 z-40 h-16 bg-[#F9F6F0]/95 backdrop-blur border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="font-display text-xl font-bold tracking-tight text-[#1C1B18] hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mithilanetwork
          </button>

          {/* Zone 2: Concise single-line navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active = route.section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                    active
                      ? 'text-[#B91C1C] border-[#B91C1C]'
                      : 'text-[#57534E] border-transparent hover:text-[#1C1B18]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action CTA + mobile drawer button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => go('portal')}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route.section === 'portal'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
              }`}
            >
              {portalLabel}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 border border-[#E5DFD3] bg-white text-[#1C1B18] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-b border-[#E5DFD3] px-4 py-4 space-y-2 shadow-sm">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`block w-full text-left px-3 py-2 text-sm font-medium cursor-pointer ${
                  route.section === item.id
                    ? 'bg-[#F9F6F0] text-[#B91C1C]'
                    : 'text-[#1C1B18] hover:bg-[#F9F6F0]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E5DFD3] grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => go('institutions', 'lnmu')}
                className="text-left px-3 py-1.5 text-xs text-[#57534E] hover:text-[#1C1B18] cursor-pointer"
              >
                LNMU Darbhanga
              </button>
              <button
                type="button"
                onClick={() => go('info', 'feedback')}
                className="text-left px-3 py-1.5 text-xs text-[#57534E] hover:text-[#1C1B18] cursor-pointer"
              >
                Feedback & Helpdesk
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Non-blocking status toast */}
      {toast && (
        <div
          role="status"
          className={`border-b px-4 py-2.5 text-sm ${
            toast.tone === 'error'
              ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
              : 'bg-[#FFFBEB] border-[#FDE68A] text-[#78350F]'
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={onDismissToast}
              className="text-xs font-semibold underline cursor-pointer shrink-0"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Institutional Footer */}
      <footer className="bg-[#1C1B18] text-[#E5DFD3] mt-16 border-t border-[#292524]">
        <div
          className="h-1.5 w-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #B91C1C 0 18px, #B45309 18px 36px, #0F766E 36px 54px, #1E3A8A 54px 72px)',
          }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <h2 className="font-display text-lg font-bold text-white mb-2">
                Mithilanetwork
              </h2>
              <p className="text-xs font-mono uppercase tracking-wider text-[#D6CFC2] mb-3">
                मिथिला की शिक्षा · Bihar · India
              </p>
              <p className="text-sm text-[#A8A29E] leading-relaxed">
                मिथिला और बिहार के विद्यार्थियों के लिए प्रवेश, परीक्षा, परिणाम, छात्रवृत्ति,
                विश्वविद्यालय निर्देशिका और आरटीआई (RTI) सहायता का स्वतंत्र शैक्षणिक मंच।
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#D6CFC2] mb-3">
                Academic Portals
              </h3>
              <ul className="space-y-2 text-sm text-[#D6CFC2]">
                <li>
                  <button type="button" onClick={() => go('academics', 'ug')} className="hover:text-white cursor-pointer">
                    UG Admission (CBCS)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('academics', 'pg')} className="hover:text-white cursor-pointer">
                    PG &amp; PhD Admissions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('academics', 'examination')} className="hover:text-white cursor-pointer">
                    Examination &amp; Admit Cards
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('academics', 'results')} className="hover:text-white cursor-pointer">
                    Results &amp; Marksheet Help
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('academics', 'syllabus')} className="hover:text-white cursor-pointer">
                    Syllabus &amp; Calendar
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#D6CFC2] mb-3">
                Universities &amp; Support
              </h3>
              <ul className="space-y-2 text-sm text-[#D6CFC2]">
                <li>
                  <button type="button" onClick={() => go('institutions', 'lnmu')} className="hover:text-white cursor-pointer">
                    LNMU Darbhanga Hub
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('institutions', 'universities')} className="hover:text-white cursor-pointer">
                    12 Bihar Universities
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('institutions', 'boards')} className="hover:text-white cursor-pointer">
                    BSEB / CBSE &amp; UGC NET
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('support', 'bihar-scholarship')} className="hover:text-white cursor-pointer">
                    Bihar &amp; NSP Scholarships
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('tools', 'rti')} className="hover:text-white cursor-pointer">
                    RTI Act 2005 Generator
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#D6CFC2] mb-3">
                Helpdesk &amp; Policies
              </h3>
              <ul className="space-y-2 text-sm text-[#D6CFC2]">
                <li>
                  <button type="button" onClick={() => go('info', 'feedback')} className="hover:text-white cursor-pointer">
                    Feedback &amp; Issue Report
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('info', 'about')} className="hover:text-white cursor-pointer">
                    About &amp; Disclaimer
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('info', 'privacy')} className="hover:text-white cursor-pointer">
                    Privacy &amp; Terms
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('info', 'accessibility')} className="hover:text-white cursor-pointer">
                    Accessibility
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('info', 'sitemap')} className="hover:text-white cursor-pointer">
                    Complete Site Map
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#292524] flex flex-col sm:flex-row justify-between gap-4 text-xs text-[#A8A29E]">
            <p>
              © 2026 Mithilanetwork. यह एक स्वतंत्र छात्र सूचना पोर्टल है; किसी सरकारी विभाग या विश्वविद्यालय की आधिकारिक वेबसाइट नहीं।
            </p>
            <p>महत्वपूर्ण तिथि, शुल्क या पात्रता की पुष्टि संबंधित आधिकारिक अधिसूचना से अवश्य करें।</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
