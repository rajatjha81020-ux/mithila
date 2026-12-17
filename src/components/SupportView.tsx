import { Bookmark, ExternalLink } from 'lucide-react';
import { STUDENT_FAQS, STUDENT_GUIDES } from '../data/mithilaCatalog.ts';
import type { RouteState, SupportTab } from '../types/portal.ts';

interface SupportViewProps {
  activeTab: SupportTab;
  onTabChange: (tab: SupportTab) => void;
  onBookmark: (item: {
    itemType: 'Guide' | 'Portal';
    title: string;
    subtitle: string;
    targetRoute: string;
  }) => Promise<void>;
  onNavigate: (next: RouteState) => void;
}

const SUPPORT_TABS: Array<{ id: SupportTab; label: string }> = [
  { id: 'scholarships', label: 'Scholarship Hub' },
  { id: 'bihar-scholarship', label: 'Bihar Scholarship' },
  { id: 'national-scholarship', label: 'National Scholarship (NSP)' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'migration', label: 'Migration' },
  { id: 'guides', label: 'Student Guides' },
  { id: 'faq', label: 'FAQ' },
];

export function SupportView({
  activeTab,
  onTabChange,
  onBookmark,
  onNavigate,
}: SupportViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-6">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B45309] font-semibold">
          Scholarships &amp; Student Services
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1 text-balance">
          Student Support, Documents &amp; Guides
        </h1>
        <p className="text-sm text-[#57534E] mt-2 max-w-2xl">
          बिहार व केंद्र सरकार की छात्रवृत्ति योजनाएँ, प्रमाणपत्र, माइग्रेशन, आवेदन मार्गदर्शिका और सामान्य प्रश्नोत्तर।
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {SUPPORT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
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

      {activeTab === 'scholarships' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-lg font-bold text-[#1C1B18]">Bihar Scholarship Guide</h2>
            <p className="text-sm text-[#57534E] mt-2">
              Post Matric Scholarship (PMS), MedhaSoft व कन्या उत्थान की पात्रता व भुगतान स्थिति।
            </p>
            <button
              type="button"
              onClick={() => onTabChange('bihar-scholarship')}
              className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              Open Bihar Scholarship →
            </button>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-lg font-bold text-[#1C1B18]">National Scholarship (NSP)</h2>
            <p className="text-sm text-[#57534E] mt-2">
              केंद्र सरकार की छात्रवृत्ति योजनाएँ, OTR पंजीकरण व संस्थान सत्यापन मार्गदर्शन।
            </p>
            <button
              type="button"
              onClick={() => onTabChange('national-scholarship')}
              className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              Open NSP Guide →
            </button>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-lg font-bold text-[#1C1B18]">Student Documents</h2>
            <p className="text-sm text-[#57534E] mt-2">
              Provisional, Degree, Marksheet, Character और Migration प्रमाणपत्र सेवाएँ।
            </p>
            <button
              type="button"
              onClick={() => onTabChange('certificates')}
              className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              Open Certificates →
            </button>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-lg font-bold text-[#1C1B18]">Helpdesk &amp; FAQ</h2>
            <p className="text-sm text-[#57534E] mt-2">
              छात्रों की सामान्य समस्याएँ, लंबित आवेदन समाधान व प्रतिक्रिया टिकट।
            </p>
            <button
              type="button"
              onClick={() => onTabChange('faq')}
              className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              Open FAQ →
            </button>
          </div>
        </div>
      )}

      {activeTab === 'bihar-scholarship' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">Post Matric Scholarship (PMS)</h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              SC/ST एवं BC/EBC वर्ग के बिहार निवासी छात्रों के लिए मैट्रिक के बाद उच्च शिक्षा हेतु
              छात्रवृत्ति। आवेदन के समय Bonafide Certificate, शुल्क रसीद, आय/जाति/निवास प्रमाणपत्र
              व Aadhaar-seeded बैंक खाता आवश्यक होता है।
            </p>
            <a
              href="https://state.bihar.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
            >
              Official Bihar Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">MedhaSoft Bihar Portal</h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              मुख्यमंत्री कन्या उत्थान योजना (इंटर/स्नातक प्रोत्साहन राशि), साइकिल/पोशाक और
              प्री-मैट्रिक छात्र योजनाओं के लिए पंजीकरण व भुगतान स्थिति की जांच।
            </p>
            <a
              href="https://medhasoft.bihar.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
            >
              Open medhasoft.bihar.gov.in <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {activeTab === 'national-scholarship' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">National Scholarship Portal (NSP)</h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              केंद्र सरकार की छात्रवृत्ति योजनाओं के लिए One-Time Registration (OTR), e-KYC,
              Fresh/Renewal आवेदन और भुगतान स्थिति जांच।
            </p>
            <a
              href="https://scholarships.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
            >
              Visit scholarships.gov.in <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">Required Documents &amp; Verification</h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              आधार कार्ड, आय/जाति/निवास प्रमाणपत्र, पिछले वर्ष का अंकपत्र, Bonafide व बैंक खाता
              संस्थान (INO) और जिला स्तर (DNO) से सत्यापित होना अनिवार्य है।
            </p>
            <button
              type="button"
              onClick={() => onTabChange('certificates')}
              className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              Check Certificate Guides →
            </button>
          </div>
        </div>
      )}

      {activeTab === 'certificates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Provisional Certificate',
              body: 'डिग्री छपने से पूर्व अस्थायी प्रमाणपत्र हेतु अंतिम अंकपत्र, एडमिट कार्ड व शुल्क रसीद के साथ विश्वविद्यालय काउंटर/पोर्टल पर आवेदन करें।',
            },
            {
              title: 'Original Degree Certificate',
              body: 'दीक्षांत समारोह के बाद या ऑनलाइन पोर्टल के माध्यम से मूल डिग्री प्रमाणपत्र प्राप्त करने की प्रक्रिया।',
            },
            {
              title: 'Duplicate Marksheet & Correction',
              body: 'खोई हुई मार्कशीट के लिए FIR/शपथपत्र या त्रुटि सुधार हेतु परीक्षा शाखा आवेदन।',
            },
            {
              title: 'Character & CLC / TC',
              body: 'महाविद्यालय के प्राचार्य कार्यालय से चरित्र प्रमाणपत्र व College Leaving Certificate प्राप्त करें।',
            },
            {
              title: 'Migration Certificate',
              body: 'अन्य विश्वविद्यालय में उच्च शिक्षा प्रवेश हेतु Migration प्राप्त करने की नियम-पुस्तिका।',
              route: 'migration' as SupportTab,
            },
          ].map((cert) => (
            <div key={cert.title} className="bg-white border border-[#E5DFD3] p-6">
              <h2 className="font-display text-lg font-bold text-[#1C1B18]">{cert.title}</h2>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{cert.body}</p>
              {cert.route && (
                <button
                  type="button"
                  onClick={() => onTabChange(cert.route!)}
                  className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Open Migration Guide →
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'migration' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: 'Who Needs a Migration Certificate?',
              body: 'जब कोई विद्यार्थी एक विश्वविद्यालय या शिक्षा बोर्ड से उत्तीर्ण होकर दूसरे विश्वविद्यालय में नामांकन लेता है, तब मूल Migration Certificate जमा करना होता है।',
            },
            {
              title: 'Required Documents',
              body: 'अंतिम वर्ष/सेमेस्टर का अंकपत्र, Registration Slip, CLC की प्रति, पहचान पत्र एवं निर्धारित विश्वविद्यालय चालान/ऑनलाइन शुल्क रसीद।',
            },
            {
              title: 'Application Process',
              body: 'अपने विश्वविद्यालय के Student Service पोर्टल (या परीक्षा/सामान्य शाखा काउंटर) पर आवेदन जमा कर प्राप्ति रसीद सुरक्षित रखें।',
            },
            {
              title: 'Official University Verification',
              body: 'नवीनतम शुल्क व ऑनलाइन/ऑफलाइन नियम हमेशा संबंधित विश्वविद्यालय की आधिकारिक वेबसाइट से सत्यापित करें।',
              officialUrl: 'https://www.lnmu.ac.in/',
            },
          ].map((card) => (
            <div key={card.title} className="bg-white border border-[#E5DFD3] p-6">
              <h2 className="font-display text-lg font-bold text-[#1C1B18]">{card.title}</h2>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{card.body}</p>
              {card.officialUrl && (
                <a
                  href={card.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
                >
                  Visit LNMU Official <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'guides' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDENT_GUIDES.map((guide) => (
            <article key={guide.id} className="bg-white border border-[#E5DFD3] p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-[#1C1B18]">{guide.title}</h2>
                <button
                  type="button"
                  onClick={() =>
                    onBookmark({
                      itemType: 'Guide',
                      title: guide.title,
                      subtitle: guide.summary,
                      targetRoute: 'support:guides',
                    })
                  }
                  aria-label={`Bookmark ${guide.title}`}
                  className="text-[#57534E] hover:text-[#B91C1C] cursor-pointer shrink-0"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#57534E] mt-2">{guide.summary}</p>
              <ol className="mt-4 space-y-2 text-sm text-[#1C1B18] border-t border-[#EFEAE0] pt-4">
                {guide.steps.map((step, idx) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#B91C1C] pt-0.5">
                      {idx + 1}.
                    </span>
                    <span className="text-[#57534E]">{step}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      )}

      {activeTab === 'faq' && (
        <div className="space-y-4">
          {STUDENT_FAQS.map((faq) => (
            <div key={faq.id} className="bg-white border border-[#E5DFD3] p-6">
              <h2 className="font-display text-lg font-bold text-[#1C1B18]">{faq.question}</h2>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{faq.answer}</p>
              <button
                type="button"
                onClick={() => {
                  const [sec, sub] = faq.routeTarget.split(':');
                  onNavigate({ section: sec as RouteState['section'], subTab: sub });
                }}
                className="mt-3 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                {faq.routeLabel} →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
