import { Bookmark, ExternalLink } from 'lucide-react';
import type { AcademicsTab, LiveNotice, RouteState } from '../types/portal.ts';

interface AcademicsViewProps {
  activeTab: AcademicsTab;
  notices: LiveNotice[];
  onTabChange: (tab: AcademicsTab) => void;
  onBookmark: (item: {
    itemType: 'Portal';
    title: string;
    subtitle: string;
    targetRoute: string;
  }) => Promise<void>;
  onNavigate: (next: RouteState) => void;
}

const ACADEMIC_TABS: Array<{ id: AcademicsTab; label: string }> = [
  { id: 'admission', label: 'Admissions' },
  { id: 'ug', label: 'UG (CBCS)' },
  { id: 'pg', label: 'PG Details' },
  { id: 'phd', label: 'PhD / PAT' },
  { id: 'registration', label: 'Registration' },
  { id: 'examination', label: 'Examination' },
  { id: 'admit-cards', label: 'Admit Cards' },
  { id: 'results', label: 'Results' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'calendar', label: 'Academic Calendar' },
];

const TAB_DETAILS: Record<
  AcademicsTab,
  {
    title: string;
    subtitle: string;
    cards: Array<{ heading: string; description: string; actionLabel?: string; officialUrl?: string; route?: RouteState }>;
    checklist: string[];
  }
> = {
  admission: {
    title: 'Admissions Hub (UG, PG & PhD)',
    subtitle: 'स्नातक, स्नातकोत्तर एवं शोध प्रवेश, आवेदन, मेरिट लिस्ट और नामांकन प्रक्रिया।',
    cards: [
      {
        heading: 'UG Admission (4-Year CBCS)',
        description: 'BA, BSc, BCom प्रवेश आवेदन, मेरिट लिस्ट, कॉलेज आवंटन और नामांकन।',
        actionLabel: 'Open UG Details',
        route: { section: 'academics', subTab: 'ug' },
      },
      {
        heading: 'PG Admission',
        description: 'MA, MSc, MCom मेरिट सूची, प्रवेश आवेदन और विभागीय सत्यापन।',
        actionLabel: 'Open PG Details',
        route: { section: 'academics', subTab: 'pg' },
      },
      {
        heading: 'PhD / Research (PAT)',
        description: 'पीएचडी प्रवेश परीक्षा (PAT), NET/JRF छूट और शोध पंजीकरण सूचना।',
        actionLabel: 'Open PhD Guide',
        route: { section: 'academics', subTab: 'phd' },
      },
      {
        heading: 'Admission Documents Checklist',
        description: 'CLC/TC, अंकपत्र, जाति/आवास/EWS प्रमाणपत्र और माइग्रेशन की पूरी सूची।',
        actionLabel: 'View Guides',
        route: { section: 'support', subTab: 'guides' },
      },
    ],
    checklist: [
      'आवेदन से पहले इंटर/स्नातक अंकपत्र, ईमेल, मोबाइल नंबर व पासपोर्ट फोटो तैयार रखें।',
      'कॉलेज विकल्प (Preference) चुनते समय अपने जिले के संबद्ध व अंगीभूत कॉलेजों की विषयवार सीटें जांचें।',
      'Selection List में नाम आने पर निर्धारित तिथि के भीतर Allotment Letter व मूल CLC के साथ कॉलेज में नामांकन कराएँ।',
    ],
  },
  ug: {
    title: 'UG Details — 4-Year CBCS (BA · BSc · BCom)',
    subtitle: 'बिहार के राज्य विश्वविद्यालयों में लागू 4-वर्षीय स्नातक (CBCS) पाठ्यक्रम व प्रवेश विवरण।',
    cards: [
      {
        heading: 'Major & Minor Subjects (MJC / MIC)',
        description: 'प्रमुख विषय (Major) और सहायक विषय (Minor) का चयन एवं क्रेडिट संरचना।',
      },
      {
        heading: 'MDC, AEC, SEC & VAC',
        description: 'Multidisciplinary, Ability Enhancement, Skill Enhancement और Value Added Courses।',
      },
      {
        heading: 'LNMU UG Portal',
        description: 'दरभंगा, मधुबनी, समस्तीपुर व बेगूसराय कॉलेजों के लिए UG प्रवेश व परीक्षा लिंक।',
        actionLabel: 'Open LNMU Official',
        officialUrl: 'https://www.lnmu.ac.in/',
      },
      {
        heading: 'UG Semester Results',
        description: 'Semester I से VIII तक परिणाम व SGPA/CGPA मूल्यांकन नियम।',
        actionLabel: 'Open Results',
        route: { section: 'academics', subTab: 'results' },
      },
    ],
    checklist: [
      '4-Year UG CBCS में प्रत्येक वर्ष 2 सेमेस्टर (कुल 8 सेमेस्टर) होते हैं।',
      'प्रत्येक सेमेस्टर में 70 अंक की बाह्य विश्वविद्यालय परीक्षा व 30 अंक का आंतरिक मूल्यांकन (CIA) होता है।',
      'परीक्षा फॉर्म भरने से पहले कॉलेज में CIA और उपस्थिति (75% मानक) पूरी करना आवश्यक है।',
    ],
  },
  pg: {
    title: 'PG Details — MA · MSc · MCom',
    subtitle: 'स्नातकोत्तर प्रवेश, सेमेस्टर प्रणाली, विभागीय नामांकन व शोध प्रबंधन सूचना।',
    cards: [
      {
        heading: 'PG Merit List & Subject Allotment',
        description: 'स्नातक Honours/Major अंकों के आधार पर विभाग व पीजी सेंटर आवंटन।',
      },
      {
        heading: '4-Semester CBCS Structure',
        description: 'M.A., M.Sc. एवं M.Com के चार सेमेस्टर, प्रैक्टिकल और Dissertation नियम।',
      },
      {
        heading: 'UGC NET & Scholarship Eligibility',
        description: 'PG अंतिम वर्ष/उत्तीर्ण छात्रों के लिए UGC NET और बिहार पोस्ट मैट्रिक छात्रवृत्ति।',
        actionLabel: 'Open UGC NET Hub',
        route: { section: 'institutions', subTab: 'net' },
      },
      {
        heading: 'Migration for Other University Graduates',
        description: 'अन्य विश्वविद्यालय से स्नातक उत्तीर्ण छात्रों के लिए मूल Migration जमा करना अनिवार्य।',
        actionLabel: 'Migration Guide',
        route: { section: 'support', subTab: 'migration' },
      },
    ],
    checklist: [
      'PG आवेदन में Graduation Part-III / Sem-VIII का अंतिम अंकपत्र और विश्वविद्यालय नाम सही भरें।',
      'अन्य विश्वविद्यालय के छात्रों को नामांकन के समय Original Migration Certificate प्रस्तुत करना होता है।',
    ],
  },
  phd: {
    title: 'PhD & Research Programmes (PAT)',
    subtitle: 'PhD Admission Test (PAT), छूट श्रेणी, साक्षात्कार और कोर्सवर्क मार्गदर्शन।',
    cards: [
      {
        heading: 'PAT Entrance & Exemption',
        description: 'UGC NET / CSIR NET / JRF / GATE उत्तीर्ण अभ्यर्थियों के लिए लिखित परीक्षा से छूट नियम।',
      },
      {
        heading: 'Pre-PhD Coursework',
        description: 'शोध कार्यप्रणाली (Research Methodology) व विषयवार कोर्सवर्क परीक्षा विवरण।',
      },
      {
        heading: 'UGC PhD Regulations',
        description: 'न्यूनतम मानक एवं प्रक्रिया संबंधी यूजीसी के अद्यतन दिशानिर्देश।',
        actionLabel: 'Visit ugc.gov.in',
        officialUrl: 'https://www.ugc.gov.in',
      },
      {
        heading: 'Departmental DRC & Synopsis',
        description: 'शोध प्रस्ताव (Synopsis) प्रस्तुति एवं पर्यवेक्षक (Supervisor) आवंटन।',
      },
    ],
    checklist: [
      'PG में कम से कम 55% अंक (आरक्षित श्रेणी के लिए 50%) अनिवार्य हैं।',
      'साक्षात्कार के समय Research Proposal / Synopsis की प्रति साथ ले जाएँ।',
    ],
  },
  registration: {
    title: 'University Registration & Dummy Slip',
    subtitle: 'विश्वविद्यालय पंजीकरण, डमी रजिस्ट्रेशन स्लिप सुधार और अंतिम पंजीकरण संख्या।',
    cards: [
      {
        heading: 'Fresh Admission Registration',
        description: 'नामांकन के बाद विश्वविद्यालय पोर्टल पर ऑनलाइन पंजीकरण शुल्क व फॉर्म सत्यापन।',
      },
      {
        heading: 'Dummy Registration Correction',
        description: 'नाम, पिता/माता का नाम, श्रेणी या विषय में त्रुटि होने पर डमी स्लिप सुधार अवधि।',
      },
      {
        heading: 'Final Registration Slip',
        description: 'सभी सेमेस्टर परीक्षा फॉर्म और प्रमाणपत्रों के लिए स्थायी Registration Number सुरक्षित रखें।',
      },
      {
        heading: 'Inter-University Migration Check',
        description: 'BSEB से आने वाले और अन्य बोर्ड/विश्वविद्यालय छात्रों के लिए माइग्रेशन अपलोड।',
        actionLabel: 'Migration Info',
        route: { section: 'support', subTab: 'migration' },
      },
    ],
    checklist: [
      'डमी रजिस्ट्रेशन स्लिप जारी होते ही नाम की वर्तनी, जन्मतिथि और Major/Minor विषयों की जांच करें।',
      'रजिस्ट्रेशन नंबर के बिना कोई भी परीक्षा फॉर्म नहीं भरा जा सकता।',
    ],
  },
  examination: {
    title: 'Examination Center',
    subtitle: 'परीक्षा फॉर्म, विषयवार परीक्षा कार्यक्रम (Programme), प्रैक्टिकल व उत्तर-कुंजी सूचना।',
    cards: [
      {
        heading: 'Examination Form Portal',
        description: 'Regular, Ex-Regular व Back Paper परीक्षा फॉर्म भरने की समय-सारिणी और शुल्क।',
      },
      {
        heading: 'Exam Programme & Centre List',
        description: 'विषय ग्रुप, प्रथम/द्वितीय पाली समय और संबद्ध परीक्षा केंद्रों की सूची।',
      },
      {
        heading: 'Practical & Viva Examination',
        description: 'कॉलेज/गृह केंद्र पर आयोजित होने वाली प्रायोगिक परीक्षा की तिथियाँ।',
      },
      {
        heading: 'Exam Form Step-by-Step Guide',
        description: 'ऑनलाइन फॉर्म भरने व कॉलेज सत्यापन की पूरी प्रक्रिया।',
        actionLabel: 'Open Student Guides',
        route: { section: 'support', subTab: 'guides' },
      },
    ],
    checklist: [
      'परीक्षा फॉर्म की हार्ड कॉपी और भुगतान रसीद निर्धारित तिथि तक अपने महाविद्यालय में अवश्य जमा करें।',
      'प्रायोगिक परीक्षा (Practical) छूटने पर परिणाम Pending/ABSENT हो सकता है।',
    ],
  },
  'admit-cards': {
    title: 'Admit Cards & Hall Tickets',
    subtitle: 'विश्वविद्यालय, BSEB, CBSE और NTA परीक्षा प्रवेश पत्र डाउनलोड व सुधार नियम।',
    cards: [
      {
        heading: 'University Admit Card Download',
        description: 'UG/PG सेमेस्टर प्रवेश पत्र Registration No. / Roll No. और मोबाइल नंबर से डाउनलोड करें।',
      },
      {
        heading: 'Principal Signature & Seal',
        description: 'ऑनलाइन डाउनलोड प्रवेश पत्र पर महाविद्यालय प्राचार्य के हस्ताक्षर व मुहर अनिवार्य होने पर सत्यापित कराएँ।',
      },
      {
        heading: 'Board & NTA Admit Cards',
        description: 'BSEB Dummy/Final Admit Card और UGC NET / CSIR NET Hall Ticket।',
        actionLabel: 'Open Boards & NET',
        route: { section: 'institutions', subTab: 'boards' },
      },
      {
        heading: 'Admit Card Error Correction',
        description: 'फोटो, हस्ताक्षर या विषय कोड में त्रुटि होने पर तुरंत परीक्षा शाखा से संपर्क करें।',
      },
    ],
    checklist: [
      'परीक्षा केंद्र पर प्रवेश पत्र के साथ मूल आधार कार्ड / कॉलेज पहचान पत्र अवश्य ले जाएँ।',
      'कम से कम दो प्रिंट कॉपी सुरक्षित रखें।',
    ],
  },
  results: {
    title: 'Results & Marksheet Correction',
    subtitle: 'UG/PG परिणाम, बिहार बोर्ड परिणाम, TR अंकपत्र एवं ABSENT/Pending सुधार प्रक्रिया।',
    cards: [
      {
        heading: 'UG & PG Semester Results',
        description: 'LNMU एवं अन्य बिहार विश्वविद्यालयों के ऑनलाइन मार्कशीट और पास/प्रमोटेड स्थिति।',
        actionLabel: 'Check LNMU Hub',
        route: { section: 'institutions', subTab: 'lnmu' },
      },
      {
        heading: 'ABSENT / Pending Result Fix',
        description: 'परीक्षा केंद्र की Attendance Sheet (Memo Copy) व एडमिट कार्ड के साथ परीक्षा विभाग में आवेदन।',
      },
      {
        heading: 'Scrutiny & Re-totalling',
        description: 'अंकों से असंतुष्ट छात्रों के लिए स्क्रूटनी आवेदन व आरटीआई उत्तर-पुस्तिका अवलोकन।',
        actionLabel: 'Open RTI Generator',
        route: { section: 'tools', subTab: 'rti' },
      },
      {
        heading: 'Percentage Calculator',
        description: 'प्राप्त अंकों का प्रतिशत एवं डिवीजन तुरंत निकालें।',
        actionLabel: 'Calculate Percentage',
        route: { section: 'tools', subTab: 'calculators' },
      },
    ],
    checklist: [
      'ऑनलाइन परिणाम केवल अस्थायी संदर्भ के लिए होता है; मूल अंकपत्र महाविद्यालय के माध्यम से वितरित किया जाता है।',
      'लंबित या ABSENT परिणाम सुधार हेतु प्राचार्य का अग्रसारण पत्र अनिवार्य है।',
    ],
  },
  syllabus: {
    title: 'Syllabus & Study Resources',
    subtitle: 'CBCS UG, PG, बिहार बोर्ड (BSEB), CBSE और UGC NET के विषयवार पाठ्यक्रम लिंक।',
    cards: [
      {
        heading: '4-Year UG CBCS Syllabus',
        description: 'राजभवन बिहार द्वारा स्वीकृत समान CBCS पाठ्यक्रम (Arts, Science, Commerce)।',
      },
      {
        heading: 'PG (MA / MSc / MCom) Syllabus',
        description: 'विश्वविद्यालय विभागों के अनुसार स्नातकोत्तर सेमेस्टर पाठ्यक्रम।',
      },
      {
        heading: 'BSEB & CBSE Curriculum',
        description: 'कक्षा 9 से 12 तक बोर्ड परीक्षा पाठ्यक्रम व मॉडल पेपर।',
        actionLabel: 'Visit CBSE / BSEB',
        route: { section: 'institutions', subTab: 'boards' },
      },
      {
        heading: 'UGC NET & CSIR NET Syllabus',
        description: 'Paper I (Teaching & Research Aptitude) तथा विषयवार कोड पाठ्यक्रम।',
        actionLabel: 'Open NET Hub',
        officialUrl: 'https://ugcnet.nta.ac.in',
      },
    ],
    checklist: [
      'पढ़ाई शुरू करने से पहले अपने विश्वविद्यालय के वर्तमान सत्र (CBCS / Old Part) का पाठ्यक्रम कोड जांचें।',
    ],
  },
  calendar: {
    title: 'Academic Calendar & Session Schedule',
    subtitle: 'बिहार राज्य विश्वविद्यालयों के शैक्षणिक सत्र, परीक्षा अवधि और अवकाश कैलेंडर।',
    cards: [
      {
        heading: 'Raj Bhavan Uniform Academic Calendar',
        description: 'बिहार के सभी विश्वविद्यालयों के लिए कुलाधिपति कार्यालय द्वारा जारी सत्र-नियमितीकरण कैलेंडर।',
        actionLabel: 'Chancellor Office',
        route: { section: 'institutions', subTab: 'governor' },
      },
      {
        heading: 'Admission & Registration Window',
        description: 'मई–जुलाई प्रवेश प्रक्रिया और अगस्त–सितंबर पंजीकरण चरण।',
      },
      {
        heading: 'Odd & Even Semester Exams',
        description: 'नवंबर–दिसंबर (Odd Semester) और अप्रैल–मई (Even Semester) परीक्षा चक्र।',
      },
      {
        heading: 'University Holiday List',
        description: 'ग्रीष्मावकाश, छठ, दुर्गापूजा व राजपत्रित अवकाश हेतु संबंधित विश्वविद्यालय आदेश देखें।',
      },
    ],
    checklist: [
      'अवकाश या परीक्षा तिथि में अपरिहार्य परिवर्तन होने पर विश्वविद्यालय की आधिकारिक अधिसूचना ही मान्य होती है।',
    ],
  },
};

export function AcademicsView({
  activeTab,
  notices,
  onTabChange,
  onBookmark,
  onNavigate,
}: AcademicsViewProps) {
  const current = TAB_DETAILS[activeTab] || TAB_DETAILS.admission;

  const relatedNotices = notices.filter((n) => {
    if (activeTab === 'admission' || activeTab === 'ug' || activeTab === 'pg' || activeTab === 'phd' || activeTab === 'registration') {
      return n.category === 'Admission' || n.category === 'General';
    }
    if (activeTab === 'results') return n.category === 'Results';
    if (activeTab === 'admit-cards') return n.category === 'Admit Cards' || n.category === 'Examination';
    return n.category === 'Examination' || n.category === 'Governor';
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B91C1C] font-semibold">
            Academic Portal
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1 text-balance">
            {current.title}
          </h1>
          <p className="text-sm text-[#57534E] mt-2 max-w-2xl">{current.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onBookmark({
              itemType: 'Portal',
              title: current.title,
              subtitle: current.subtitle,
              targetRoute: `academics:${activeTab}`,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#D6CFC2] bg-white text-xs font-semibold text-[#1C1B18] hover:border-[#1E3A8A] cursor-pointer shrink-0 self-start"
        >
          <Bookmark className="w-4 h-4" /> Bookmark Section
        </button>
      </div>

      {/* Interactive Tab Switcher */}
      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Academic Sections">
        {ACADEMIC_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18] hover:text-[#1C1B18]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {current.cards.map((card) => (
          <div key={card.heading} className="bg-white border border-[#E5DFD3] p-6">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">{card.heading}</h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{card.description}</p>
            {card.route && card.actionLabel && (
              <button
                type="button"
                onClick={() => onNavigate(card.route!)}
                className="mt-4 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
              >
                {card.actionLabel} →
              </button>
            )}
            {card.officialUrl && card.actionLabel && (
              <a
                href={card.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline"
              >
                {card.actionLabel} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Student Checklist & Related Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-[#E5DFD3] p-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#B45309] font-semibold">
            Student Checklist
          </p>
          <h3 className="font-display text-lg font-bold text-[#1C1B18] mt-1 mb-4">
            आवश्यक निर्देश व सावधानियाँ
          </h3>
          <ul className="space-y-3 text-sm text-[#57534E]">
            {current.checklist.map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#B91C1C] pt-0.5">
                  0{index + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E5DFD3] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-[#1C1B18]">Related Notices</h3>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'updates' })}
              className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          {relatedNotices.length === 0 ? (
            <p className="text-sm text-[#57534E]">No notices in this category yet.</p>
          ) : (
            <div className="divide-y divide-[#EFEAE0]">
              {relatedNotices.slice(0, 3).map((notice) => (
                <div key={notice.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-xs font-mono uppercase text-[#57534E]">
                    {notice.category} · {notice.authority}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate({ section: 'updates', noticeId: notice.id })}
                    className="text-left text-sm font-semibold text-[#1C1B18] hover:text-[#B91C1C] mt-0.5 cursor-pointer"
                  >
                    {notice.title}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
