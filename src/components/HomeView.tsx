import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BIHAR_UNIVERSITIES,
  STUDENT_FAQS,
} from '../data/mithilaCatalog.ts';
import type { LiveNotice, RouteState } from '../types/portal.ts';

interface HomeViewProps {
  notices: LiveNotice[];
  onNavigate: (next: RouteState) => void;
}

export function HomeView({ notices, onNavigate }: HomeViewProps) {
  const [query, setQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onNavigate({ section: 'updates', searchQuery: query.trim() });
  };

  const quickPortals = [
    {
      title: 'Admissions',
      subtitle: 'UG · PG · PhD · Registration',
      icon: GraduationCap,
      target: { section: 'academics' as const, subTab: 'admission' },
    },
    {
      title: 'Examinations',
      subtitle: 'Forms · Programme · Practical',
      icon: FileText,
      target: { section: 'academics' as const, subTab: 'examination' },
    },
    {
      title: 'Results & Admit Cards',
      subtitle: 'Marksheet · Correction · Slip',
      icon: BookOpen,
      target: { section: 'academics' as const, subTab: 'results' },
    },
    {
      title: 'Bihar Universities',
      subtitle: 'LNMU & 11 State Institutions',
      icon: Landmark,
      target: { section: 'institutions' as const, subTab: 'universities' },
    },
    {
      title: 'Scholarships',
      subtitle: 'Bihar PMS · MedhaSoft · NSP',
      icon: ShieldCheck,
      target: { section: 'support' as const, subTab: 'scholarships' },
    },
    {
      title: 'Tools & RTI',
      subtitle: 'Percentage · Age · Section 6(1)',
      icon: Calculator,
      target: { section: 'tools' as const, subTab: 'rti' },
    },
  ];

  const featuredUniversities = BIHAR_UNIVERSITIES.slice(0, 6);
  const topNotices = notices.slice(0, 5);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-[#E5DFD3] bg-[#F5EFE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#B91C1C] font-semibold mb-4">
                मिथिला की शिक्षा · Bihar · India · शिक्षा · परीक्षा · अधिकार
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#1C1B18] leading-[1.1] text-balance mb-5">
                मिथिला और बिहार की हर शैक्षणिक जानकारी{' '}
                <span className="text-[#B91C1C]">एक विश्वसनीय स्थान पर</span>
              </h1>
              <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mb-8">
                LNMU दरभंगा, बिहार के 12 राज्य विश्वविद्यालयों, BSEB/CBSE बोर्ड, UGC NET, छात्रवृत्ति,
                दस्तावेज़ मार्गदर्शन और RTI अधिनियम 2005 आवेदन प्रारूप के लिए समर्पित छात्र सूचना पोर्टल।
              </p>

              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="खोजें — LNMU Result, UG CBCS, BSEB, MedhaSoft, NET..."
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[#D6CFC2] text-sm text-[#1C1B18] placeholder:text-[#78716C] focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B91C1C] text-white text-sm font-semibold hover:bg-[#991B1B] transition-colors cursor-pointer shrink-0"
                >
                  Search Updates
                </button>
              </form>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#E5DFD3]">
                <div>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#1C1B18]">12</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Bihar Universities</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#1C1B18]">35+</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Academic &amp; Service Guides</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#1C1B18]">RTI 6(1)</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Hindi Draft Generator</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#1C1B18]">Live</p>
                  <p className="text-xs text-[#57534E] mt-0.5">Student Dashboard Sync</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="bg-white border border-[#E5DFD3] p-2">
                <div className="aspect-[16/10] w-full bg-[#E5DFD3] overflow-hidden">
                  <img
                    src="/src/assets/images/mithila_campus_hero_1797485739125.jpg"
                    alt="Heritage university campus quadrangle in Mithila, Bihar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2.5 flex items-center justify-between text-xs text-[#57534E] border-t border-[#E5DFD3] mt-2">
                  <span>Darbhanga · Mithila Academic Corridor</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'institutions', subTab: 'lnmu' })}
                    className="font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                  >
                    LNMU Hub →
                  </button>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Portal Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B45309] font-semibold">
              Portal Index
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B18] mt-1">
              Explore Mithilanetwork Sections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ section: 'info', subTab: 'sitemap' })}
            className="text-sm font-semibold text-[#1E3A8A] hover:underline cursor-pointer text-left"
          >
            View complete site map →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickPortals.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group text-left bg-white border border-[#E5DFD3] p-6 hover:border-[#1E3A8A] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  <ArrowRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1E3A8A] transition-colors shrink-0" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1C1B18] mt-4">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#57534E] mt-1.5">{item.subtitle}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Latest Updates + Darbhanga Heritage Spotlight */}
      <section className="border-y border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#E5DFD3]">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B91C1C] font-semibold">
                    Notice Board
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#1C1B18] mt-1">
                    Latest Academic Updates
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'updates' })}
                  className="text-sm font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  All Updates →
                </button>
              </div>

              <div className="divide-y divide-[#EFEAE0]">
                {topNotices.map((notice) => (
                  <article key={notice.id} className="py-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-1.5">
                      <span
                        className={
                          notice.priority === 'Urgent'
                            ? 'text-[#B91C1C] font-semibold'
                            : notice.priority === 'Important'
                              ? 'text-[#B45309] font-semibold'
                              : ''
                        }
                      >
                        {notice.priority}
                      </span>
                      {' · '}
                      {notice.category}
                      {' · '}
                      {notice.authority}
                      {' · '}
                      {notice.createdAtLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ section: 'updates', noticeId: notice.id })
                      }
                      className="text-left font-display text-lg font-semibold text-[#1C1B18] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                    >
                      {notice.title}
                    </button>
                    <p className="text-sm text-[#57534E] mt-1.5 line-clamp-2">
                      {notice.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#E5DFD3] bg-[#F9F6F0] p-6">
                <div className="aspect-[4/3] w-full bg-[#E5DFD3] overflow-hidden mb-5">
                  <img
                    src="/src/assets/images/darbhanga_heritage_hall_1797485738532.jpg"
                    alt="Darbhanga Raj heritage university architecture in Bihar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#B45309] font-semibold">
                  Featured Hub · Darbhanga
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1B18] mt-1">
                  Lalit Narayan Mithila University (LNMU)
                </h3>
                <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                  दरभंगा, मधुबनी, समस्तीपुर और बेगूसराय के महाविद्यालयों के लिए UG/PG प्रवेश,
                  रजिस्ट्रेशन, परीक्षा फॉर्म, एडमिट कार्ड, परिणाम एवं प्रमाणपत्र मार्गदर्शन।
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'institutions', subTab: 'lnmu' })}
                    className="text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    Open LNMU Hub →
                  </button>
                  <a
                    href="https://www.lnmu.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1E3A8A] hover:underline"
                  >
                    lnmu.ac.in <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bihar Universities Snapshot & Student Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
                  State Directory
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1C1B18] mt-1">
                  Bihar Universities Directory
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'institutions', subTab: 'universities' })}
                className="text-sm font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                All 12 Universities →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredUniversities.map((uni) => (
                <div key={uni.id} className="bg-white border border-[#E5DFD3] p-4">
                  <p className="text-xs font-mono uppercase text-[#57534E]">{uni.city}</p>
                  <h3 className="font-display text-base font-bold text-[#1C1B18] mt-1">
                    {uni.name}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{uni.focus}</p>
                  {uni.officialUrl && (
                    <a
                      href={uni.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline mt-3"
                    >
                      Official Site <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6">
            <div className="aspect-[4/3] w-full bg-[#E5DFD3] overflow-hidden mb-5">
              <img
                src="/src/assets/images/student_study_desk_1797485739567.jpg"
                alt="Student desk with textbooks and RTI application drafting notebook"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A] font-semibold">
              Student Utilities &amp; Rights
            </p>
            <h3 className="font-display text-xl font-bold text-[#1C1B18] mt-1">
              Calculators &amp; RTI Act 2005 Drafts
            </h3>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              अपना अंक प्रतिशत एवं आयु गणना करें, और सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के
              अंतर्गत विश्वविद्यालय/बोर्ड हेतु मानक हिंदी आवेदन ड्राफ्ट तैयार कर अपने खाते में सहेजें।
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ section: 'tools', subTab: 'rti' })}
                className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#172554] transition-colors cursor-pointer"
              >
                Open RTI Generator
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'tools', subTab: 'calculators' })}
                className="px-4 py-2 border border-[#D6CFC2] text-[#1C1B18] text-sm font-medium hover:bg-[#F9F6F0] transition-colors cursor-pointer"
              >
                Student Calculators
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Student FAQs Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-white border border-[#E5DFD3] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5DFD3]">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                Quick Helpdesk
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1C1B18] mt-1">
                Common Student Questions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'support', subTab: 'faq' })}
              className="text-sm font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
            >
              All FAQs &amp; Guides →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {STUDENT_FAQS.slice(0, 3).map((faq) => (
              <div key={faq.id}>
                <h3 className="font-display text-base font-bold text-[#1C1B18]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
