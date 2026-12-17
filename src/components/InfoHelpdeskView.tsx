import { useEffect, useState, type FormEvent } from 'react';
import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase.ts';
import { useFirebase } from '../context/FirebaseContext.tsx';
import { POLICY_PAGES } from '../data/mithilaCatalog.ts';
import type { FeedbackTicketDoc, InfoTab, RouteState } from '../types/portal.ts';
import { OperationType, handleFirestoreError } from '../utils/firestoreErrors.ts';

interface InfoHelpdeskViewProps {
  activeTab: InfoTab;
  onTabChange: (tab: InfoTab) => void;
  onNotify: (message: string, tone?: 'info' | 'error') => void;
  onNavigate: (next: RouteState) => void;
}

const INFO_TABS: Array<{ id: InfoTab; label: string }> = [
  { id: 'feedback', label: 'Feedback & Report' },
  { id: 'contact', label: 'Contact' },
  { id: 'about', label: 'About' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'terms', label: 'Terms' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'sitemap', label: 'Site Map' },
];

const ISSUE_TYPES: FeedbackTicketDoc['issueType'][] = [
  'Broken Link',
  'Incorrect Information',
  'Feature Suggestion',
  'Academic Query',
  'Other',
];

export function InfoHelpdeskView({
  activeTab,
  onTabChange,
  onNotify,
  onNavigate,
}: InfoHelpdeskViewProps) {
  const { user, isAdmin, signInWithGoogle } = useFirebase();

  const [name, setName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [issueType, setIssueType] = useState<FeedbackTicketDoc['issueType']>('Broken Link');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [adminTickets, setAdminTickets] = useState<FeedbackTicketDoc[]>([]);

  useEffect(() => {
    if (user?.displayName && !name) setName(user.displayName);
    if (user?.email && !email) setEmail(user.email);
  }, [user, name, email]);

  useEffect(() => {
    if (!isAdmin || (activeTab !== 'feedback' && activeTab !== 'contact')) {
      return;
    }
    const q = query(
      collection(db, 'feedback'),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setAdminTickets(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: String(raw.userId || ''),
              name: String(raw.name || ''),
              email: String(raw.email || ''),
              issueType: raw.issueType as FeedbackTicketDoc['issueType'],
              message: String(raw.message || ''),
              status: raw.status as FeedbackTicketDoc['status'],
              createdAtLabel: raw.createdAt?.toDate
                ? raw.createdAt.toDate().toLocaleDateString('en-IN')
                : 'Recent',
            };
          })
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'feedback');
      }
    );
    return () => unsub();
  }, [isAdmin, activeTab]);

  const handleSubmitTicket = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      onNotify('Please sign in with Google to submit a verified report.', 'error');
      return;
    }

    const cleanName = (name || user.displayName || 'Student').trim().slice(0, 120);
    const cleanEmail = (email || user.email || '').trim().slice(0, 160);
    const cleanMessage = message.trim().slice(0, 1500);

    if (cleanName.length < 1 || cleanMessage.length < 5) {
      onNotify('कृपया कम से कम 5 अक्षरों का स्पष्ट संदेश लिखें।', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'feedback'), {
        userId: user.uid,
        name: cleanName,
        email: cleanEmail,
        issueType,
        message: cleanMessage,
        status: 'Open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setMessage('');
      onNotify('आपकी प्रतिक्रिया / त्रुटि रिपोर्ट सफलतापूर्वक दर्ज हो गई है।');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateTicketStatus = async (
    ticketId: string,
    status: FeedbackTicketDoc['status']
  ) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'feedback', ticketId), {
        status,
        updatedAt: serverTimestamp(),
      });
      onNotify(`Ticket marked as ${status}.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `feedback/${ticketId}`);
    }
  };

  const sitemapGroups = [
    {
      heading: 'Primary & Updates',
      links: [
        { label: 'Home Portal', route: { section: 'home' as const } },
        { label: 'Latest Updates & Notice Archive', route: { section: 'updates' as const } },
        { label: 'Student Login & Dashboard', route: { section: 'portal' as const } },
      ],
    },
    {
      heading: 'Academics & Examinations',
      links: [
        { label: 'Admissions Hub', route: { section: 'academics' as const, subTab: 'admission' } },
        { label: 'UG Details (4-Year CBCS)', route: { section: 'academics' as const, subTab: 'ug' } },
        { label: 'PG Details (MA / MSc / MCom)', route: { section: 'academics' as const, subTab: 'pg' } },
        { label: 'PhD / PAT Admission', route: { section: 'academics' as const, subTab: 'phd' } },
        { label: 'University Registration', route: { section: 'academics' as const, subTab: 'registration' } },
        { label: 'Examination Center', route: { section: 'academics' as const, subTab: 'examination' } },
        { label: 'Admit Cards', route: { section: 'academics' as const, subTab: 'admit-cards' } },
        { label: 'Results & Correction', route: { section: 'academics' as const, subTab: 'results' } },
        { label: 'Syllabus Resources', route: { section: 'academics' as const, subTab: 'syllabus' } },
        { label: 'Academic Calendar', route: { section: 'academics' as const, subTab: 'calendar' } },
      ],
    },
    {
      heading: 'Universities, Boards & Services',
      links: [
        { label: '12 Bihar Universities', route: { section: 'institutions' as const, subTab: 'universities' } },
        { label: 'LNMU Darbhanga Hub', route: { section: 'institutions' as const, subTab: 'lnmu' } },
        { label: 'Colleges Directory', route: { section: 'institutions' as const, subTab: 'colleges' } },
        { label: 'BSEB & CBSE School Boards', route: { section: 'institutions' as const, subTab: 'boards' } },
        { label: 'UGC NET & CSIR NET', route: { section: 'institutions' as const, subTab: 'net' } },
        { label: 'Governor / Chancellor Office', route: { section: 'institutions' as const, subTab: 'governor' } },
        { label: 'Bihar Scholarship & MedhaSoft', route: { section: 'support' as const, subTab: 'bihar-scholarship' } },
        { label: 'National Scholarship Portal (NSP)', route: { section: 'support' as const, subTab: 'national-scholarship' } },
        { label: 'Certificates & Marksheet Help', route: { section: 'support' as const, subTab: 'certificates' } },
        { label: 'Migration Certificate Guide', route: { section: 'support' as const, subTab: 'migration' } },
        { label: 'Student Guides & FAQ', route: { section: 'support' as const, subTab: 'guides' } },
      ],
    },
    {
      heading: 'Tools, RTI & Information',
      links: [
        { label: 'RTI Act 2005 Draft Generator', route: { section: 'tools' as const, subTab: 'rti' } },
        { label: 'Percentage & Age Calculators', route: { section: 'tools' as const, subTab: 'calculators' } },
        { label: 'Feedback & Issue Reporting', route: { section: 'info' as const, subTab: 'feedback' } },
        { label: 'About Mithilanetwork', route: { section: 'info' as const, subTab: 'about' } },
        { label: 'Privacy Policy & Terms', route: { section: 'info' as const, subTab: 'privacy' } },
        { label: 'Disclaimer & Accessibility', route: { section: 'info' as const, subTab: 'disclaimer' } },
      ],
    },
  ];

  const policyContent =
    activeTab === 'about'
      ? POLICY_PAGES.about
      : activeTab === 'privacy'
        ? POLICY_PAGES.privacy
        : activeTab === 'disclaimer'
          ? POLICY_PAGES.disclaimer
          : activeTab === 'terms'
            ? POLICY_PAGES.terms
            : activeTab === 'accessibility'
              ? POLICY_PAGES.accessibility
              : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-6">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#57534E] font-semibold">
          Helpdesk &amp; Institutional Information
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1">
          {policyContent
            ? policyContent.title
            : activeTab === 'sitemap'
              ? 'Complete Portal Site Map'
              : activeTab === 'contact'
                ? 'Contact & Student Support'
                : 'Feedback & Issue Reporting'}
        </h1>
        <p className="text-sm text-[#57534E] mt-2">
          {policyContent
            ? policyContent.subtitle
            : 'सुझाव, गलत लिंक की सूचना, सुधार अनुरोध और संपूर्ण पोर्टल निर्देशिका।'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {INFO_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {(activeTab === 'feedback' || activeTab === 'contact') && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                संपर्क एवं त्रुटि सुधार सहायता
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                वेबसाइट पर किसी टूटे हुए लिंक (Broken Link), तिथि अपडेट या विश्वविद्यालय सूचना में सुधार
                हेतु टिकट दर्ज करें। सभी रिपोर्ट आपके स्टूडेंट डैशबोर्ड पर ट्रैक की जा सकती हैं।
              </p>
              <div className="bg-[#F9F6F0] border border-[#E5DFD3] p-4 text-xs text-[#57534E] space-y-1.5">
                <p>
                  <strong className="text-[#1C1B18]">Admin Desk:</strong> Mithilanetwork Editorial
                  Review
                </p>
                <p>
                  <strong className="text-[#1C1B18]">Coverage:</strong> Darbhanga, Madhubani,
                  Samastipur, Begusarai &amp; All Bihar Universities
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmitTicket}
              className="lg:col-span-7 bg-white border border-[#E5DFD3] p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                Submit Feedback / Report an Issue
              </h2>

              {!user && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#78350F]">
                    स्पैम रोकने के लिए टिकट दर्ज करने हेतु Google Sign-In आवश्यक है।
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-4 py-1.5 bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    Sign in with Google
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    नाम (Name)
                  </label>
                  <input
                    required
                    minLength={1}
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="आपका नाम"
                    className="w-full px-3 py-2 border border-[#D6CFC2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    ईमेल (Email)
                  </label>
                  <input
                    type="email"
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2 border border-[#D6CFC2] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                  समस्या का प्रकार (Issue Type)
                </label>
                <select
                  value={issueType}
                  onChange={(e) =>
                    setIssueType(e.target.value as FeedbackTicketDoc['issueType'])
                  }
                  className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
                >
                  {ISSUE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                  विवरण (Message)
                </label>
                <textarea
                  required
                  minLength={5}
                  maxLength={1500}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="पेज का नाम, लिंक या सुधार का स्पष्ट विवरण लिखें..."
                  className="w-full px-3 py-2 border border-[#D6CFC2] text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !user}
                className="px-6 py-2.5 bg-[#B91C1C] text-white text-sm font-semibold hover:bg-[#991B1B] disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Ticket'}
              </button>
            </form>
          </div>

          {isAdmin && (
            <section className="bg-white border border-[#1E3A8A] p-6">
              <h2 className="font-display text-xl font-bold text-[#1C1B18] mb-4">
                Admin Feedback Queue ({adminTickets.length})
              </h2>
              {adminTickets.length === 0 ? (
                <p className="text-sm text-[#57534E]">No feedback tickets submitted yet.</p>
              ) : (
                <div className="divide-y divide-[#EFEAE0]">
                  {adminTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs font-mono uppercase text-[#57534E]">
                          {ticket.status} · {ticket.issueType} · {ticket.name} ({ticket.email}) ·{' '}
                          {ticket.createdAtLabel}
                        </p>
                        <p className="text-sm text-[#1C1B18] mt-1">{ticket.message}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {(['Open', 'Reviewed', 'Resolved'] as const).map((statusOption) => (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() =>
                              void handleUpdateTicketStatus(ticket.id, statusOption)
                            }
                            className={`px-3 py-1 text-xs font-semibold border cursor-pointer ${
                              ticket.status === statusOption
                                ? 'bg-[#1C1B18] text-white border-[#1C1B18]'
                                : 'bg-white text-[#57534E] border-[#D6CFC2] hover:border-[#1C1B18]'
                            }`}
                          >
                            {statusOption}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {policyContent && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {policyContent.cards.map((card) => (
            <div key={card.heading} className="bg-white border border-[#E5DFD3] p-6">
              <h2 className="font-display text-lg font-bold text-[#1C1B18]">{card.heading}</h2>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'sitemap' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sitemapGroups.map((group) => (
            <div key={group.heading} className="bg-white border border-[#E5DFD3] p-6">
              <h2 className="font-display text-lg font-bold text-[#1C1B18] border-b border-[#E5DFD3] pb-3 mb-4">
                {group.heading}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="text-left text-[#1E3A8A] hover:text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
