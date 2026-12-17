export type NoticeCategory =
  | 'Admission'
  | 'Examination'
  | 'Results'
  | 'Admit Cards'
  | 'Scholarship'
  | 'Boards'
  | 'NET'
  | 'Governor'
  | 'General';

export type NoticePriority = 'Normal' | 'Important' | 'Urgent';

export interface CuratedNotice {
  id: string;
  title: string;
  category: NoticeCategory;
  authority: string;
  summary: string;
  importantDates: string;
  affectedGroup: string;
  sourceUrl: string;
  priority: NoticePriority;
  publishedLabel: string;
}

export interface DirectoryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  section: string;
  officialUrl?: string;
  routeTarget?: string;
  tags: string[];
}

export interface UniversityEntry {
  id: string;
  name: string;
  city: string;
  focus: string;
  officialUrl?: string;
  featured?: boolean;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  routeTarget: string;
  routeLabel: string;
}

export const BIHAR_UNIVERSITIES: UniversityEntry[] = [
  {
    id: 'lnmu',
    name: 'Lalit Narayan Mithila University (LNMU)',
    city: 'Darbhanga',
    focus: 'UG / PG / PhD Admissions, Semester Exams, Results & Student Services across Mithila region',
    officialUrl: 'https://www.lnmu.ac.in/',
    featured: true,
  },
  {
    id: 'ksdsu',
    name: 'K.S. Darbhanga Sanskrit University',
    city: 'Darbhanga',
    focus: 'Shastri, Acharya, and Sanskrit research programmes & examination notifications',
    officialUrl: 'https://ksdsu.edu.in/',
  },
  {
    id: 'pu',
    name: 'Patna University',
    city: 'Patna',
    focus: 'Centralized UG/PG admissions, entrance tests, and constituent college notices',
    officialUrl: 'https://pup.ac.in/',
  },
  {
    id: 'ppu',
    name: 'Patliputra University',
    city: 'Patna',
    focus: 'UG CBCS semester exams, registration, admit cards, and merit lists',
    officialUrl: 'https://ppup.ac.in/',
  },
  {
    id: 'brabu',
    name: 'B.R. Ambedkar Bihar University (BRABU)',
    city: 'Muzaffarpur',
    focus: 'Muzaffarpur & Tirhut division college admissions, TDC results, and exam programmes',
    officialUrl: 'https://www.brabu.net/',
  },
  {
    id: 'purnea',
    name: 'Purnea University',
    city: 'Purnia',
    focus: 'Seemanchal division UG/PG admission portal, registration, and semester results',
    officialUrl: 'https://www.purneauniversity.ac.in/',
  },
  {
    id: 'mu',
    name: 'Magadh University',
    city: 'Bodh Gaya',
    focus: 'Degree pending results, examination forms, and academic calendar notices',
    officialUrl: 'https://www.magadhuniversity.ac.in/',
  },
  {
    id: 'tmbu',
    name: 'Tilka Manjhi Bhagalpur University',
    city: 'Bhagalpur',
    focus: 'Anga region constituent & affiliated college admissions and results',
    officialUrl: 'https://tmbuniv.ac.in/',
  },
  {
    id: 'jpu',
    name: 'Jai Prakash University',
    city: 'Chapra',
    focus: 'Saran division graduation & post-graduation examination notices',
    officialUrl: 'https://jpv.ac.in/',
  },
  {
    id: 'vksu',
    name: 'Veer Kunwar Singh University',
    city: 'Arrah',
    focus: 'Shahabad division online exam forms, admit cards, and marksheets',
    officialUrl: 'https://vksu.ac.in/',
  },
  {
    id: 'munger',
    name: 'Munger University',
    city: 'Munger',
    focus: 'UG/PG semester exam schedules, registration, and scrutiny notifications',
    officialUrl: 'https://www.mungeruniversity.ac.in/',
  },
  {
    id: 'mmhapu',
    name: 'MMH Arabic & Persian University',
    city: 'Patna',
    focus: 'Alim, Fazil, vocational, and language degree examinations',
    officialUrl: 'https://mmhapu.ac.in/',
  },
];

export const CURATED_NOTICES: CuratedNotice[] = [
  {
    id: 'curated-lnmu-ug-cbcs',
    title: 'LNMU 4-Year UG (CBCS) Admission, Registration & Semester Examination Guidance',
    category: 'Admission',
    authority: 'Lalit Narayan Mithila University, Darbhanga',
    summary:
      'स्नातक (BA, BSc, BCom) CBCS सत्र के अंतर्गत आवेदन, मेरिट लिस्ट, कॉलेज आवंटन और नामांकन सत्यापन की प्रक्रिया आधिकारिक विश्वविद्यालय पोर्टल पर जारी अधिसूचना के अनुसार पूरी की जाती है।',
    importantDates: 'Check official LNMU admission portal for active merit list & spot round dates',
    affectedGroup: 'UG CBCS Semester I–VIII Students (Darbhanga, Madhubani, Samastipur, Begusarai)',
    sourceUrl: 'https://www.lnmu.ac.in/',
    priority: 'Important',
    publishedLabel: 'Academic Session 2025–29',
  },
  {
    id: 'curated-lnmu-exam-form',
    title: 'UG / PG Examination Form, Practical Schedule & Admit Card Checklist',
    category: 'Examination',
    authority: 'Examination Controller — Bihar State Universities',
    summary:
      'परीक्षा फॉर्म भरने से पहले अपना Registration Number, विषय संयोजन, पूर्व सेमेस्टर के अंक और कॉलेज फॉरवर्डिंग की स्थिति अवश्य जांचें। एडमिट कार्ड में त्रुटि होने पर परीक्षा शुरू होने से पहले कॉलेज/विभाग से सुधार कराएँ।',
    importantDates: 'Verify exam form deadline & late-fine window in university notification',
    affectedGroup: 'UG & PG Regular / Back / Ex-Regular Candidates',
    sourceUrl: 'https://www.lnmu.ac.in/',
    priority: 'Urgent',
    publishedLabel: 'Exam Cycle Notice',
  },
  {
    id: 'curated-bseb-boards',
    title: 'BSEB Matric (Class 10) & Intermediate (Class 12) Registration, Admit Card & Scrutiny',
    category: 'Boards',
    authority: 'Bihar School Examination Board (BSEB), Patna',
    summary:
      'बिहार विद्यालय परीक्षा समिति के अंतर्गत मैट्रिक और इंटरमीडिएट (Science, Arts, Commerce) पंजीकरण, डमी एडमिट कार्ड सुधार, परीक्षा कार्यक्रम, परिणाम एवं कंपार्टमेंटल/स्क्रूटनी आवेदन विद्यालय प्राचार्य या आधिकारिक पोर्टल के माध्यम से होते हैं।',
    importantDates: 'Verify dummy admit card correction & annual exam dates on BSEB portal',
    affectedGroup: 'BSEB Class 10 & Class 12 Students',
    sourceUrl: 'https://www.biharboardonline.com',
    priority: 'Important',
    publishedLabel: 'Board Circular',
  },
  {
    id: 'curated-pms-medhasoft',
    title: 'Bihar Post Matric Scholarship (PMS) & MedhaSoft Verification Requirements',
    category: 'Scholarship',
    authority: 'Education Department, Govt. of Bihar / MedhaSoft',
    summary:
      'बिहार पोस्ट मैट्रिक छात्रवृत्ति और मुख्यमंत्री कन्या उत्थान / मेधासॉफ्ट योजनाओं के लिए Bonafide Certificate, Fee Receipt, आय/जाति/निवास प्रमाणपत्र तथा Aadhaar-seeded बैंक खाता सक्रिय होना आवश्यक है।',
    importantDates: 'Verify institute verification & defect rectification deadlines',
    affectedGroup: 'Bihar Domicile Matric, Inter, UG, PG & Technical Students',
    sourceUrl: 'https://medhasoft.bihar.gov.in/',
    priority: 'Important',
    publishedLabel: 'Scholarship Advisory',
  },
  {
    id: 'curated-ugc-net-nta',
    title: 'UGC NET & CSIR NET — Application, City Intimation, Answer Key & Result Hub',
    category: 'NET',
    authority: 'National Testing Agency (NTA) & UGC',
    summary:
      'JRF, Assistant Professor और PhD Admission पात्रता के लिए Paper I व विषयवार पाठ्यक्रम, आवेदन सुधार विंडो, उत्तर-कुंजी आपत्ति एवं स्कोरकार्ड केवल आधिकारिक NTA पोर्टल से डाउनलोड करें।',
    importantDates: 'June & December cycles — check NTA bulletin',
    affectedGroup: 'Postgraduate Candidates & Research Scholars',
    sourceUrl: 'https://ugcnet.nta.ac.in',
    priority: 'Normal',
    publishedLabel: 'National Exam',
  },
  {
    id: 'curated-chancellor-calendar',
    title: 'Raj Bhavan / Chancellor Office — Uniform Academic Calendar & Ordinance Updates',
    category: 'Governor',
    authority: 'Governor Secretariat (Chancellor of State Universities), Bihar',
    summary:
      'बिहार के सभी राज्य विश्वविद्यालयों के शैक्षणिक कैलेंडर, दीक्षांत समारोह, कुलपति नियुक्ति एवं CBCS अध्यादेश कुलाधिपति कार्यालय व उच्च शिक्षा विभाग के आदेशों के अनुरूप लागू होते हैं।',
    importantDates: 'Continuous academic session compliance across Bihar universities',
    affectedGroup: 'All Bihar State Universities & Affiliated Colleges',
    sourceUrl: 'https://state.bihar.gov.in',
    priority: 'Normal',
    publishedLabel: 'Chancellor Office',
  },
  {
    id: 'curated-result-correction',
    title: 'ABSENT / Pending Result & Marksheet Correction Standard Procedure',
    category: 'Results',
    authority: 'University Examination Branch Helpdesk Guide',
    summary:
      'यदि परिणाम में ABSENT, Promoted या अंक त्रुटि दिखती है, तो अपनी Attendance Sheet (Memo Copy), Admit Card, तथा कॉलेज प्राचार्य से अग्रसारित आवेदन के साथ विश्वविद्यालय के परीक्षा विभाग में जमा करें।',
    importantDates: 'Apply within the correction window after result publication',
    affectedGroup: 'All UG / PG Students with Result Discrepancies',
    sourceUrl: 'https://www.lnmu.ac.in/',
    priority: 'Normal',
    publishedLabel: 'Student Guidance',
  },
];

export const INSTITUTIONAL_SECTIONS: Record<string, DirectoryItem[]> = {
  admission: [
    {
      id: 'adm-ug',
      title: 'UG Admission (4-Year CBCS)',
      subtitle: 'स्नातक प्रवेश प्रक्रिया',
      description: 'BA, BSc, BCom प्रवेश आवेदन, मेरिट लिस्ट, कॉलेज आवंटन और दस्तावेज़ सत्यापन।',
      section: 'Admission',
      routeTarget: 'academics:ug',
      tags: ['UG', 'CBCS', 'Merit List'],
    },
    {
      id: 'adm-pg',
      title: 'PG Admission',
      subtitle: 'स्नातकोत्तर प्रवेश',
      description: 'MA, MSc, MCom और अन्य PG पाठ्यक्रमों में आवेदन, मेरिट एवं विभागीय नामांकन।',
      section: 'Admission',
      routeTarget: 'academics:pg',
      tags: ['PG', 'MA/MSc/MCom'],
    },
    {
      id: 'adm-phd',
      title: 'PhD / PAT Research Admission',
      subtitle: 'शोध प्रवेश व PAT',
      description: 'PhD Admission Test (PAT), छूट श्रेणी (NET/JRF), साक्षात्कार एवं कोर्सवर्क सूचना।',
      section: 'Admission',
      routeTarget: 'academics:phd',
      tags: ['PhD', 'Research', 'PAT'],
    },
    {
      id: 'adm-reg',
      title: 'University Registration',
      subtitle: 'पंजीकरण एवं स्लिप',
      description: 'नव-नामांकित छात्रों का विश्वविद्यालय पंजीकरण, डमी स्लिप और रजिस्ट्रेशन नंबर प्राप्ति।',
      section: 'Admission',
      routeTarget: 'academics:registration',
      tags: ['Registration', 'Slip'],
    },
  ],
  academics: [
    {
      id: 'acad-exam',
      title: 'Examination Forms & Programme',
      subtitle: 'परीक्षा फॉर्म व कार्यक्रम',
      description: 'Semester / Part परीक्षा फॉर्म भरने की तिथि, शुल्क, विषयवार पाली व परीक्षा केंद्र सूची।',
      section: 'Examination',
      routeTarget: 'academics:examination',
      tags: ['Exam Form', 'Routine'],
    },
    {
      id: 'acad-admit',
      title: 'Admit Cards & Practical Exam',
      subtitle: 'प्रवेश पत्र व प्रायोगिक परीक्षा',
      description: 'ऑनलाइन एडमिट कार्ड डाउनलोड, प्राचार्य हस्ताक्षर नियम और नाम/विषय त्रुटि सुधार।',
      section: 'Admit Cards',
      routeTarget: 'academics:admit-cards',
      tags: ['Admit Card', 'Practical'],
    },
    {
      id: 'acad-results',
      title: 'Results & Marksheet Correction',
      subtitle: 'परीक्षा परिणाम व सुधार',
      description: 'UG/PG सेमेस्टर परिणाम, TR/अंकपत्र, ABSENT सुधार व स्क्रूटनी आवेदन मार्गदर्शन।',
      section: 'Results',
      routeTarget: 'academics:results',
      tags: ['Result', 'Marksheet'],
    },
    {
      id: 'acad-syllabus',
      title: 'Syllabus & Course Structure',
      subtitle: 'पाठ्यक्रम संसाधन',
      description: 'LNMU व बिहार विश्वविद्यालयों के CBCS UG, PG, BSEB, CBSE एवं UGC NET पाठ्यक्रम लिंक।',
      section: 'Syllabus',
      routeTarget: 'academics:syllabus',
      tags: ['Syllabus', 'CBCS'],
    },
    {
      id: 'acad-calendar',
      title: 'Academic Calendar & Session',
      subtitle: 'शैक्षणिक कैलेंडर',
      description: 'कक्षा प्रारंभ, परीक्षा अवधि, परिणाम घोषणा एवं विश्वविद्यालय अवकाश तालिका।',
      section: 'Academic Calendar',
      routeTarget: 'academics:calendar',
      tags: ['Calendar', 'Session'],
    },
  ],
  boardsAndNational: [
    {
      id: 'board-bseb-10',
      title: 'BSEB Matric (Class 10)',
      subtitle: 'बिहार बोर्ड मैट्रिक',
      description: 'Registration, dummy admit card, annual exam form, result और scrutiny।',
      section: 'Boards',
      officialUrl: 'https://www.biharboardonline.com',
      tags: ['BSEB', 'Class 10'],
    },
    {
      id: 'board-bseb-12',
      title: 'BSEB Intermediate (Class 12)',
      subtitle: 'बिहार बोर्ड इंटरमीडिएट',
      description: 'Science, Arts, Commerce संकाय परीक्षा कार्यक्रम, एडमिट कार्ड और परिणाम।',
      section: 'Boards',
      officialUrl: 'https://www.biharboardonline.com',
      tags: ['BSEB', 'Class 12'],
    },
    {
      id: 'board-cbse',
      title: 'CBSE Class 10 & 12',
      subtitle: 'केंद्रीय माध्यमिक शिक्षा बोर्ड',
      description: 'Circulars, date sheet, sample papers, syllabus और Digilocker marksheet।',
      section: 'Boards',
      officialUrl: 'https://www.cbse.gov.in',
      tags: ['CBSE', 'Curriculum'],
    },
    {
      id: 'nat-ugc-net',
      title: 'UGC NET (NTA)',
      subtitle: 'JRF • Assistant Professor • PhD',
      description: 'Application, city slip, admit card, provisional answer key और scorecard।',
      section: 'NET',
      officialUrl: 'https://ugcnet.nta.ac.in',
      tags: ['NTA', 'UGC NET'],
    },
    {
      id: 'nat-csir-net',
      title: 'CSIR NET (NTA)',
      subtitle: 'Science & Research Fellowship',
      description: 'Life, Chemical, Physical, Earth और Mathematical Sciences परीक्षा सूचना।',
      section: 'NET',
      officialUrl: 'https://csirnet.nta.ac.in',
      tags: ['NTA', 'CSIR NET'],
    },
    {
      id: 'nat-ugc',
      title: 'University Grants Commission (UGC)',
      subtitle: 'उच्च शिक्षा नियामक',
      description: 'UGC regulations, anti-ragging, scholarship schemes और मान्यता प्राप्त विश्वविद्यालय सूची।',
      section: 'NET',
      officialUrl: 'https://www.ugc.gov.in',
      tags: ['UGC', 'Regulations'],
    },
    {
      id: 'gov-chancellor',
      title: 'Governor / Chancellor Secretariat, Bihar',
      subtitle: 'कुलाधिपति कार्यालय, बिहार',
      description: 'राज्य विश्वविद्यालयों के लिए कुलाधिपति के आदेश, कुलपति नियुक्ति व दीक्षांत अधिसूचनाएँ।',
      section: 'Governor',
      officialUrl: 'https://state.bihar.gov.in',
      tags: ['Chancellor', 'Raj Bhavan'],
    },
  ],
  support: [
    {
      id: 'sup-bihar-pms',
      title: 'Bihar Post Matric Scholarship (PMS)',
      subtitle: 'बिहार छात्रवृत्ति योजना',
      description: 'पात्रता, आय प्रमाणपत्र सीमा, Bonafide अपलोड, संस्थान सत्यापन और भुगतान स्थिति।',
      section: 'Bihar Scholarship',
      officialUrl: 'https://state.bihar.gov.in',
      tags: ['PMS', 'Bihar'],
    },
    {
      id: 'sup-medhasoft',
      title: 'MedhaSoft Portal (Kanya Utthan & School Schemes)',
      subtitle: 'मेधासॉफ्ट बिहार',
      description: 'स्नातक/इंटर कन्या उत्थान प्रोत्साहन राशि व छात्रवृत्ति योजनाओं के लिए आधिकारिक पोर्टल।',
      section: 'Bihar Scholarship',
      officialUrl: 'https://medhasoft.bihar.gov.in/',
      tags: ['MedhaSoft', 'Kanya Utthan'],
    },
    {
      id: 'sup-nsp',
      title: 'National Scholarship Portal (NSP)',
      subtitle: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
      description: 'केंद्र सरकार की छात्रवृत्ति योजनाएँ, OTR पंजीकरण, नवीनीकरण और institute verification।',
      section: 'National Scholarship',
      officialUrl: 'https://scholarships.gov.in/',
      tags: ['NSP', 'Central Govt'],
    },
    {
      id: 'sup-cert',
      title: 'Certificates & Marksheet Services',
      subtitle: 'प्रोविजनल, डिग्री व चरित्र प्रमाणपत्र',
      description: 'Provisional Certificate, Original Degree, Duplicate Marksheet और Character Certificate आवेदन मार्गदर्शन।',
      section: 'Certificates',
      routeTarget: 'support:certificates',
      tags: ['Provisional', 'Degree'],
    },
    {
      id: 'sup-migration',
      title: 'Migration Certificate Guide',
      subtitle: 'माइग्रेशन प्रमाणपत्र',
      description: 'अन्य विश्वविद्यालय में नामांकन हेतु Migration लेने की प्रक्रिया व आवश्यक दस्तावेज़।',
      section: 'Migration',
      routeTarget: 'support:migration',
      tags: ['Migration', 'Transfer'],
    },
  ],
};

export const COLLEGES_HIGHLIGHTS = [
  {
    name: 'C.M. College & C.M. Science College',
    district: 'Darbhanga',
    university: 'LNMU, Darbhanga',
    type: 'Constituent College',
  },
  {
    name: 'M.R.M. College & Marwari College',
    district: 'Darbhanga',
    university: 'LNMU, Darbhanga',
    type: 'Constituent College',
  },
  {
    name: 'R.K. College & J.N. College',
    district: 'Madhubani',
    university: 'LNMU, Darbhanga',
    type: 'Constituent College',
  },
  {
    name: 'Samastipur College & B.R.B. College',
    district: 'Samastipur',
    university: 'LNMU, Darbhanga',
    type: 'Constituent College',
  },
  {
    name: 'G.D. College & S.K. Mahila College',
    district: 'Begusarai',
    university: 'LNMU, Darbhanga',
    type: 'Constituent College',
  },
  {
    name: 'Patna College, Science College & Magadh Mahila',
    district: 'Patna',
    university: 'Patna University',
    type: 'Constituent College',
  },
  {
    name: 'A.N. College & College of Commerce, Arts & Science',
    district: 'Patna',
    university: 'Patliputra University',
    type: 'Constituent College',
  },
  {
    name: 'L.S. College & R.D.S. College',
    district: 'Muzaffarpur',
    university: 'BRABU, Muzaffarpur',
    type: 'Constituent College',
  },
];

export const STUDENT_GUIDES = [
  {
    id: 'guide-exam-form',
    title: 'Exam Form कैसे भरें?',
    summary: 'आवेदन से पहले रजिस्ट्रेशन विवरण, विषय चयन, फोटो/हस्ताक्षर और शुल्क रसीद की जांच करें।',
    steps: [
      'विश्वविद्यालय के आधिकारिक परीक्षा पोर्टल पर अपना Registration No. और DOB से लॉगिन करें।',
      'Major, Minor, MDC, AEC, SEC और VAC विषयों का मिलान कॉलेज रिकॉर्ड से करें।',
      'ऑनलाइन शुल्क भुगतान के बाद Transaction Receipt और Examination Form PDF सुरक्षित रखें।',
      'कॉलेज काउंटर पर आवश्यक अंकपत्र/पंजीकरण प्रति के साथ फॉर्म सत्यापित (Verify) कराएँ।',
    ],
  },
  {
    id: 'guide-admit-card',
    title: 'Admit Card कैसे डाउनलोड करें?',
    summary: 'आधिकारिक पोर्टल से PDF डाउनलोड कर प्राचार्य के हस्ताक्षर व मुहर से सत्यापन सुनिश्चित करें।',
    steps: [
      'विश्वविद्यालय/बोर्ड पोर्टल पर Application Number या University Roll Number दर्ज करें।',
      'डाउनलोड किए गए एडमिट कार्ड में नाम, फोटो, परीक्षा केंद्र व विषय की तिथि मिलाएँ।',
      'नियमानुसार महाविद्यालय प्राचार्य से हस्ताक्षर एवं मुहर प्राप्त करें (जहाँ अनिवार्य हो)।',
      'त्रुटि मिलने पर परीक्षा शुरू होने से पूर्व परीक्षा विभाग/कॉलेज को लिखित आवेदन दें।',
    ],
  },
  {
    id: 'guide-merit',
    title: 'Merit List और College Allotment',
    summary: 'Selection list में नाम जांच, कॉलेज आवंटन पत्र और दस्तावेज़ सत्यापन की प्रक्रिया समझें।',
    steps: [
      'पहली, दूसरी या स्पॉट मेरिट सूची में अपना Application ID और आवंटित कॉलेज जांचें।',
      'Allotment Letter डाउनलोड कर मूल CLC/TC, 10वीं/12वीं अंकपत्र, जाति/आवास प्रमाणपत्र तैयार रखें।',
      'निर्धारित अंतिम तिथि से पहले आवंटित महाविद्यालय में उपस्थित होकर नामांकन शुल्क जमा करें।',
    ],
  },
  {
    id: 'guide-result',
    title: 'Result / Marksheet त्रुटि सुधार',
    summary: 'ABSENT, Pending या अंक त्रुटि सुधारने के लिए मानक आवेदन प्रक्रिया।',
    steps: [
      'ऑनलाइन परिणाम और एडमिट कार्ड की प्रति प्रिंट करें।',
      'परीक्षा केंद्र से अपनी Attendance Sheet की सत्यापित प्रति (Memo) प्राप्त करें।',
      'कॉलेज प्राचार्य से आवेदन अग्रसारित कराकर विश्वविद्यालय के परीक्षा नियंत्रक कार्यालय में जमा करें।',
    ],
  },
];

export const STUDENT_FAQS: FaqEntry[] = [
  {
    id: 'faq-admission',
    question: 'Admission मेरिट लिस्ट में नाम नहीं आया तो क्या करें?',
    answer:
      'अपनी श्रेणी (Category), कट-ऑफ अंक और कॉलेज प्राथमिकता (Preference) जांचें। अगली मेरिट सूची या Spot Admission राउंड के लिए आधिकारिक विश्वविद्यालय पोर्टल पर जारी निर्देशों का पालन करें।',
    routeTarget: 'academics:admission',
    routeLabel: 'Admission Guide देखें',
  },
  {
    id: 'faq-admit',
    question: 'Admit Card में नाम, विषय या फोटो गलत छपा है?',
    answer:
      'परीक्षा प्रारंभ होने से पहले तुरंत अपने कॉलेज के परीक्षा काउंटर और विश्वविद्यालय परीक्षा शाखा में रजिस्ट्रेशन स्लिप व फॉर्म रसीद के साथ सुधार आवेदन दें।',
    routeTarget: 'academics:admit-cards',
    routeLabel: 'Admit Card सहायता',
  },
  {
    id: 'faq-absent',
    question: 'Result में ABSENT या Pending दिख रहा है, समाधान क्या है?',
    answer:
      'परीक्षा में उपस्थित होने का प्रमाण (Exam Centre Attendance Memo Copy) और एडमिट कार्ड की प्रति कॉलेज से अग्रसारित कराकर विश्वविद्यालय परीक्षा विभाग में जमा करें।',
    routeTarget: 'academics:results',
    routeLabel: 'Result Correction देखें',
  },
  {
    id: 'faq-scholarship',
    question: 'Scholarship आवेदन Pending या Reject दिख रहा है?',
    answer:
      'MedhaSoft / PMS / NSP पोर्टल पर लॉगिन करके Institute Verification, Bonafide Certificate और Aadhaar-DBT बैंक सीडिंग स्टेटस की जांच करें।',
    routeTarget: 'support:scholarships',
    routeLabel: 'Scholarship Portal देखें',
  },
  {
    id: 'faq-official',
    question: 'आधिकारिक और सत्यापित Notice कहाँ देखें?',
    answer:
      'किसी भी अंतिम तिथि, शुल्क या परीक्षा परिवर्तन की पुष्टि संबंधित विश्वविद्यालय (जैसे LNMU), BSEB, CBSE या NTA की आधिकारिक वेबसाइट से अवश्य करें।',
    routeTarget: 'updates',
    routeLabel: 'Updates & Directory देखें',
  },
  {
    id: 'faq-rti',
    question: 'यूनिवर्सिटी में उत्तर-पुस्तिका या देरी पर RTI कैसे लगाएँ?',
    answer:
      'आप हमारे RTI Draft Generator का उपयोग कर सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के तहत ₹10 के पोस्टल ऑर्डर/कोर्ट फीस स्टाम्प के साथ जन सूचना अधिकारी (PIO) को आवेदन भेज सकते हैं।',
    routeTarget: 'tools:rti',
    routeLabel: 'RTI Generator खोलें',
  },
];

export const RTI_OFFICES = [
  'Lalit Narayan Mithila University, Darbhanga',
  'Bihar School Examination Board, Patna',
  'Education Department, Government of Bihar',
  'University Grants Commission (UGC)',
  'National Testing Agency (NTA)',
  'Patna University, Patna',
  'B.R. Ambedkar Bihar University, Muzaffarpur',
  'Purnea University, Purnia',
];

export const POLICY_PAGES = {
  about: {
    title: 'About Mithilanetwork',
    subtitle: 'मिथिला और बिहार के विद्यार्थियों के लिए एक स्वतंत्र शैक्षणिक सूचना मंच',
    cards: [
      {
        heading: 'हमारा उद्देश्य',
        body: 'मिथिला क्षेत्र (दरभंगा, मधुबनी, समस्तीपुर, बेगूसराय) एवं पूरे बिहार के विद्यार्थियों तक प्रवेश, परीक्षा, परिणाम, छात्रवृत्ति और छात्र अधिकारों से जुड़ी जानकारी एक सुव्यवस्थित स्थान पर पहुँचाना।',
      },
      {
        heading: 'सूचना की प्रकृति',
        body: 'Mithilanetwork एक स्वतंत्र विद्यार्थी सूचना पोर्टल है। यह किसी सरकारी विभाग, शिक्षा बोर्ड या विश्वविद्यालय की आधिकारिक वेबसाइट नहीं है।',
      },
      {
        heading: 'सत्यापन नीति',
        body: 'हम महत्वपूर्ण सूचनाओं को आधिकारिक पोर्टल लिंक के साथ प्रस्तुत करते हैं। किसी भी आवेदन, शुल्क या तिथि पर निर्णय लेने से पहले संबंधित संस्थान की मूल अधिसूचना अवश्य जांचें।',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'उपयोगकर्ता डेटा और सुरक्षा मानक',
    cards: [
      {
        heading: 'Google Sign-In & Profile Data',
        body: 'Student Dashboard में लॉगिन करने पर आपका नाम, ईमेल, विश्वविद्यालय, सत्र एवं पंजीकरण विवरण केवल आपकी व्यक्तिगत प्रोफ़ाइल, बुकमार्क और RTI ड्राफ्ट सहेजने हेतु सुरक्षित रखा जाता है।',
      },
      {
        heading: 'डेटा अलगाव (Data Isolation)',
        body: 'प्रत्येक विद्यार्थी का डैशबोर्ड, सहेजे गए बुकमार्क और RTI ड्राफ्ट केवल उसी प्रमाणित उपयोगकर्ता की UID तक सीमित होते हैं। सार्वजनिक नोटिस बोर्ड में कोई व्यक्तिगत जानकारी प्रदर्शित नहीं होती।',
      },
      {
        heading: 'प्रतिक्रिया और सहायता टिकट',
        body: 'Feedback फॉर्म द्वारा भेजे गए संदेश केवल पोर्टल सुधार एवं त्रुटि समाधान के लिए उपयोग किए जाते हैं।',
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    subtitle: 'आधिकारिक सत्यापन एवं उत्तरदायित्व अस्वीकरण',
    cards: [
      {
        heading: 'स्वतंत्र सूचना पोर्टल',
        body: 'Mithilanetwork का LNMU, BSEB, CBSE, NTA या बिहार सरकार से कोई आधिकारिक संबंध नहीं है। सभी आधिकारिक लोगो व ट्रेडमार्क उनके संबंधित संस्थानों की संपत्ति हैं।',
      },
      {
        heading: 'तिथि व शुल्क की पुष्टि',
        body: 'विश्वविद्यालय और बोर्ड परीक्षा तिथियों, शुल्क या पात्रता नियमों में परिवर्तन करते रहते हैं। अंतिम कार्रवाई से पूर्व आधिकारिक वेबसाइट (जैसे lnmu.ac.in, biharboardonline.com) पर जांच अनिवार्य है।',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'पोर्टल उपयोग की शर्तें',
    cards: [
      {
        heading: 'शैक्षणिक उपयोग',
        body: 'पोर्टल पर उपलब्ध कैलकुलेटर, RTI प्रारूप और मार्गदर्शिकाएँ केवल छात्रों की सहायता व शैक्षणिक जानकारी के लिए हैं।',
      },
      {
        heading: 'उचित उपयोग',
        body: 'फीडबैक या सहायता टिकट प्रणाली का दुरुपयोग, स्पैम या भ्रामक जानकारी पोस्ट करना निषिद्ध है।',
      },
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    subtitle: 'सुलभ पठन व द्विभाषी समर्थन',
    cards: [
      {
        heading: 'द्विभाषी स्पष्टता (हिन्दी + English)',
        body: 'पोर्टल देवनागरी (Noto Sans Devanagari) और उच्च-पठनीयता टाइपोग्राफी के साथ डिज़ाइन किया गया है ताकि मोबाइल व डेस्कटॉप दोनों पर सहज अनुभव मिले।',
      },
      {
        heading: 'कीबोर्ड और स्क्रीन-रीडर सहायता',
        body: 'सभी प्रमुख नेविगेशन लिंक, फ़ॉर्म लेबल और नियंत्रण स्पष्ट कॉन्ट्रास्ट अनुपात और कीबोर्ड नेविगेशन मानकों के अनुरूप हैं।',
      },
    ],
  },
};

export function generateRtiDraftText(input: {
  applicantName: string;
  address: string;
  office: string;
  questions: string;
}): string {
  const name = input.applicantName.trim() || '[आपका पूरा नाम]';
  const address = input.address.trim() || '[आपका डाक पता]';
  const office = input.office.trim() || 'Lalit Narayan Mithila University, Darbhanga';
  const lines = input.questions
    .split('\n')
    .map((line) => line.replace(/^\d+[\).\s-]*/, '').trim())
    .filter(Boolean);

  const formattedQuestions =
    lines.length > 0
      ? lines.map((line, idx) => `${idx + 1}. ${line}`).join('\n')
      : '1. [मांगी गई सूचना का स्पष्ट विवरण लिखें]';

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return [
    'सेवा में,',
    'लोक सूचना अधिकारी (PIO),',
    office,
    '',
    `दिनांक: ${today}`,
    '',
    'विषय: सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत सूचना प्राप्त करने हेतु आवेदन।',
    '',
    'महोदय / महोदया,',
    'निवेदन है कि सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत कृपया निम्नलिखित बिंदुवार सूचनाएँ निर्धारित समय-सीमा (30 दिन) के भीतर उपलब्ध कराने की कृपा करें:',
    '',
    formattedQuestions,
    '',
    'नियमानुसार ₹10/- आवेदन शुल्क (Indian Postal Order / Demand Draft / Court Fee Stamp) संलग्न है। यदि मांगी गई सूचना किसी अन्य विभाग से संबंधित हो, तो कृपया धारा 6(3) के अंतर्गत संबंधित कार्यालय को अंतरित कर मुझे सूचित करें।',
    '',
    'भवदीय,',
    name,
    address,
  ].join('\n');
}
