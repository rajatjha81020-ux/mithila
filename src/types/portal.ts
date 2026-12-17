import type { NoticeCategory, NoticePriority } from '../data/mithilaCatalog.ts';

export type MainSection =
  | 'home'
  | 'updates'
  | 'academics'
  | 'institutions'
  | 'support'
  | 'tools'
  | 'portal'
  | 'info';

export type AcademicsTab =
  | 'admission'
  | 'ug'
  | 'pg'
  | 'phd'
  | 'registration'
  | 'examination'
  | 'results'
  | 'admit-cards'
  | 'syllabus'
  | 'calendar';

export type InstitutionsTab =
  | 'universities'
  | 'lnmu'
  | 'colleges'
  | 'boards'
  | 'net'
  | 'governor';

export type SupportTab =
  | 'scholarships'
  | 'bihar-scholarship'
  | 'national-scholarship'
  | 'certificates'
  | 'migration'
  | 'guides'
  | 'faq';

export type ToolsTab = 'calculators' | 'rti';

export type InfoTab =
  | 'feedback'
  | 'contact'
  | 'about'
  | 'privacy'
  | 'disclaimer'
  | 'terms'
  | 'accessibility'
  | 'sitemap';

export interface RouteState {
  section: MainSection;
  subTab?: string;
  noticeId?: string;
  searchQuery?: string;
}

export interface LiveNotice {
  id: string;
  title: string;
  category: NoticeCategory;
  authority: string;
  summary: string;
  importantDates?: string;
  affectedGroup?: string;
  sourceUrl?: string;
  priority: NoticePriority;
  authorUid: string;
  createdAtLabel: string;
  isLive: boolean;
}

export interface StudentProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  university: string;
  programme: 'UG' | 'PG' | 'PhD' | 'BSEB' | 'CBSE' | 'UGC NET';
  session: string;
  registrationNo: string;
  rollNo: string;
}

export interface StudentBookmarkDoc {
  id: string;
  userId: string;
  itemType: 'Notice' | 'Portal' | 'University' | 'Guide';
  title: string;
  subtitle: string;
  targetRoute: string;
  createdAtLabel: string;
}

export interface RtiDraftDoc {
  id: string;
  userId: string;
  applicantName: string;
  address: string;
  office: string;
  questions: string;
  draftText: string;
  createdAtLabel: string;
}

export interface FeedbackTicketDoc {
  id: string;
  userId: string;
  name: string;
  email: string;
  issueType:
    | 'Broken Link'
    | 'Incorrect Information'
    | 'Feature Suggestion'
    | 'Academic Query'
    | 'Other';
  message: string;
  status: 'Open' | 'Reviewed' | 'Resolved';
  createdAtLabel: string;
}
