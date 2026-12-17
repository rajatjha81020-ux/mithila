import { useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Search } from 'lucide-react';
import {
  BIHAR_UNIVERSITIES,
  COLLEGES_HIGHLIGHTS,
  INSTITUTIONAL_SECTIONS,
} from '../data/mithilaCatalog.ts';
import type { InstitutionsTab, RouteState } from '../types/portal.ts';

interface InstitutionsViewProps {
  activeTab: InstitutionsTab;
  onTabChange: (tab: InstitutionsTab) => void;
  onBookmark: (item: {
    itemType: 'University' | 'Portal';
    title: string;
    subtitle: string;
    targetRoute: string;
  }) => Promise<void>;
  onNavigate: (next: RouteState) => void;
}

const INST_TABS: Array<{ id: InstitutionsTab; label: string }> = [
  { id: 'universities', label: 'Bihar Universities (12)' },
  { id: 'lnmu', label: 'LNMU Darbhanga' },
  { id: 'colleges', label: 'Colleges Directory' },
  { id: 'boards', label: 'BSEB & CBSE' },
  { id: 'net', label: 'UGC & CSIR NET' },
  { id: 'governor', label: 'Governor / Chancellor' },
];

export function InstitutionsView({
  activeTab,
  onTabChange,
  onBookmark,
  onNavigate,
}: InstitutionsViewProps) {
  const [search, setSearch] = useState('');

  const filteredUniversities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return BIHAR_UNIVERSITIES;
    return BIHAR_UNIVERSITIES.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.focus.toLowerCase().includes(q)
    );
  }, [search]);

  const filteredColleges = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COLLEGES_HIGHLIGHTS;
    return COLLEGES_HIGHLIGHTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.university.toLowerCase().includes(q)
    );
  }, [search]);

  const lnmuLinks = [
    {
      title: 'Official University Website',
      desc: 'ललित नारायण मिथिला विश्वविद्यालय की आधिकारिक वेबसाइट और अधिसूचनाएँ।',
      officialUrl: 'https://www.lnmu.ac.in/',
    },
    {
      title: 'UG Admission (4-Year CBCS)',
      desc: 'स्नातक प्रवेश, मेरिट लिस्ट, कॉलेज आवंटन और नामांकन प्रक्रिया।',
      route: { section: 'academics' as const, subTab: 'ug' },
    },
    {
      title: 'PG Admission (MA / MSc / MCom)',
      desc: 'स्नातकोत्तर प्रवेश, आवेदन, मेरिट सूची और विभागीय जानकारी।',
      route: { section: 'academics' as const, subTab: 'pg' },
    },
    {
      title: 'Examination Forms & Routine',
      desc: 'परीक्षा फॉर्म, प्रैक्टिकल शेड्यूल और परीक्षा केंद्र विवरण।',
      route: { section: 'academics' as const, subTab: 'examination' },
    },
    {
      title: 'Semester & Part Results',
      desc: 'UG / PG सेमेस्टर और पार्ट परिणाम एवं सुधार मार्गदर्शन।',
      route: { section: 'academics' as const, subTab: 'results' },
    },
    {
      title: 'Registration & Slip',
      desc: 'पंजीकरण, डमी स्लिप और रजिस्ट्रेशन नंबर से संबंधित सहायता।',
      route: { section: 'academics' as const, subTab: 'registration' },
    },
    {
      title: 'CBCS Syllabus',
      desc: 'विषयवार पाठ्यक्रम और शैक्षणिक संसाधन।',
      route: { section: 'academics' as const, subTab: 'syllabus' },
    },
    {
      title: 'Certificates & Migration',
      desc: 'Migration, Provisional, Degree व चरित्र प्रमाणपत्र सहायता।',
      route: { section: 'support' as const, subTab: 'certificates' },
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-6">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
          Institutional Directory
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1 text-balance">
          Universities, Boards, NET &amp; Chancellor Office
        </h1>
        <p className="text-sm text-[#57534E] mt-2 max-w-2xl">
          बिहार के सभी प्रमुख विश्वविद्यालय, LNMU दरभंगा हब, महाविद्यालय, BSEB/CBSE बोर्ड, NTA NET और कुलाधिपति कार्यालय।
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {INST_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setSearch('');
              onTabChange(tab.id);
            }}
            className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'universities' && (
        <div>
          <div className="relative max-w-lg mb-6">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search university by name or city (Darbhanga, Patna, Purnia)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D6CFC2] text-sm focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUniversities.map((uni) => (
              <article key={uni.id} className="bg-white border border-[#E5DFD3] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-mono uppercase text-[#B45309] font-semibold">
                      {uni.city}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onBookmark({
                          itemType: 'University',
                          title: uni.name,
                          subtitle: `${uni.city} · Bihar University`,
                          targetRoute: uni.id === 'lnmu' ? 'institutions:lnmu' : 'institutions:universities',
                        })
                      }
                      aria-label={`Bookmark ${uni.name}`}
                      className="text-[#57534E] hover:text-[#B91C1C] cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#1C1B18] mt-1.5">
                    {uni.name}
                  </h2>
                  <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{uni.focus}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EFEAE0] flex items-center justify-between gap-3">
                  {uni.officialUrl && (
                    <a
                      href={uni.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
                    >
                      Official Website <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {uni.featured && (
                    <button
                      type="button"
                      onClick={() => onTabChange('lnmu')}
                      className="text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Open LNMU Hub →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'lnmu' && (
        <div className="space-y-8">
          <div className="bg-white border border-[#E5DFD3] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-wider text-[#B91C1C] font-semibold">
                Kameshwaranagar · Darbhanga · Established 1972
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1B18] mt-1">
                Lalit Narayan Mithila University (LNMU)
              </h2>
              <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
                दरभंगा स्थित LNMU के अंतर्गत दरभंगा, मधुबनी, समस्तीपुर और बेगूसराय जिलों के सभी
                अंगीभूत एवं संबद्ध महाविद्यालयों के प्रवेश, परीक्षा, परिणाम और छात्र सेवाओं की केंद्रीकृत निर्देशिका।
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://www.lnmu.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold hover:bg-[#172554]"
                >
                  Visit lnmu.ac.in <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'tools', subTab: 'rti' })}
                  className="px-4 py-2 border border-[#D6CFC2] text-xs font-semibold text-[#1C1B18] hover:bg-[#F9F6F0] cursor-pointer"
                >
                  Draft RTI to LNMU PIO
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full bg-[#E5DFD3] overflow-hidden border border-[#E5DFD3]">
                <img
                  src="/src/assets/images/darbhanga_heritage_hall_1797485738532.jpg"
                  alt="Heritage architectural facade in Darbhanga, Mithila"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {lnmuLinks.map((item) => (
              <div key={item.title} className="bg-white border border-[#E5DFD3] p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-[#1C1B18]">{item.title}</h3>
                  <p className="text-xs text-[#57534E] mt-2 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EFEAE0]">
                  {item.officialUrl ? (
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
                    >
                      Open Portal <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : item.route ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route!)}
                      className="text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Open Guide →
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'colleges' && (
        <div>
          <div className="relative max-w-lg mb-6">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter colleges by name, district (Darbhanga, Madhubani, Patna)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D6CFC2] text-sm focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>
          <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5DFD3] bg-[#F9F6F0] text-xs font-mono uppercase text-[#57534E]">
                  <th className="py-3 px-4">Colleges</th>
                  <th className="py-3 px-4">District</th>
                  <th className="py-3 px-4">Affiliating University</th>
                  <th className="py-3 px-4">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-sm">
                {filteredColleges.map((col) => (
                  <tr key={col.name}>
                    <td className="py-3.5 px-4 font-semibold text-[#1C1B18]">{col.name}</td>
                    <td className="py-3.5 px-4 text-[#57534E]">{col.district}</td>
                    <td className="py-3.5 px-4 text-[#1E3A8A] font-medium">{col.university}</td>
                    <td className="py-3.5 px-4 text-xs font-mono text-[#57534E]">{col.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(activeTab === 'boards' || activeTab === 'net' || activeTab === 'governor') && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INSTITUTIONAL_SECTIONS.boardsAndNational
            .filter((item) => {
              if (activeTab === 'boards') return item.section === 'Boards';
              if (activeTab === 'net') return item.section === 'NET';
              return item.section === 'Governor';
            })
            .map((item) => (
              <div key={item.id} className="bg-white border border-[#E5DFD3] p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase text-[#B45309] font-semibold">
                    {item.tags.join(' · ')}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#1C1B18] mt-1.5">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-[#57534E] mt-0.5">{item.subtitle}</p>
                  <p className="text-sm text-[#57534E] mt-3 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#EFEAE0] flex items-center justify-between">
                  {item.officialUrl && (
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
                    >
                      Open Official Portal <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onBookmark({
                        itemType: 'Portal',
                        title: item.title,
                        subtitle: item.subtitle,
                        targetRoute: `institutions:${activeTab}`,
                      })
                    }
                    className="text-xs text-[#57534E] hover:text-[#B91C1C] cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
