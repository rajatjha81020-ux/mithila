import { useEffect, useState, type FormEvent } from 'react';
import { LogOut, Trash2, UserCheck } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase.ts';
import { useFirebase } from '../context/FirebaseContext.tsx';
import { BIHAR_UNIVERSITIES } from '../data/mithilaCatalog.ts';
import type {
  FeedbackTicketDoc,
  RouteState,
  RtiDraftDoc,
  StudentBookmarkDoc,
  StudentProfileDoc,
} from '../types/portal.ts';
import { OperationType, handleFirestoreError } from '../utils/firestoreErrors.ts';

interface StudentPortalViewProps {
  onNotify: (message: string, tone?: 'info' | 'error') => void;
  onNavigate: (next: RouteState) => void;
}

const PROGRAMMES: StudentProfileDoc['programme'][] = [
  'UG',
  'PG',
  'PhD',
  'BSEB',
  'CBSE',
  'UGC NET',
];

export function StudentPortalView({ onNotify, onNavigate }: StudentPortalViewProps) {
  const { user, authReady, isAdmin, authError, signingIn, signInWithGoogle, logOut } = useFirebase();

  const [profileLoaded, setProfileLoaded] = useState(false);
  const [hasProfileDoc, setHasProfileDoc] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [university, setUniversity] = useState(BIHAR_UNIVERSITIES[0].name);
  const [programme, setProgramme] = useState<StudentProfileDoc['programme']>('UG');
  const [session, setSession] = useState('2024–2028');
  const [registrationNo, setRegistrationNo] = useState('');
  const [rollNo, setRollNo] = useState('');

  const [bookmarks, setBookmarks] = useState<StudentBookmarkDoc[]>([]);
  const [rtiDrafts, setRtiDrafts] = useState<RtiDraftDoc[]>([]);
  const [tickets, setTickets] = useState<FeedbackTicketDoc[]>([]);
  const [activeDraft, setActiveDraft] = useState<RtiDraftDoc | null>(null);

  useEffect(() => {
    if (!authReady || !user) {
      setProfileLoaded(false);
      setHasProfileDoc(false);
      setBookmarks([]);
      setRtiDrafts([]);
      setTickets([]);
      return;
    }

    let cancelled = false;
    const loadProfile = async () => {
      try {
        const snap = await getDoc(doc(db, 'users', user.uid));
        if (cancelled) return;
        if (snap.exists()) {
          const data = snap.data() as StudentProfileDoc;
          setHasProfileDoc(true);
          setDisplayName(data.displayName || user.displayName || '');
          setUniversity(data.university || BIHAR_UNIVERSITIES[0].name);
          setProgramme(data.programme || 'UG');
          setSession(data.session || '2024–2028');
          setRegistrationNo(data.registrationNo || '');
          setRollNo(data.rollNo || '');
        } else {
          setHasProfileDoc(false);
          setDisplayName(user.displayName || '');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      } finally {
        if (!cancelled) setProfileLoaded(true);
      }
    };

    void loadProfile();

    const bookmarksQ = query(
      collection(db, 'users', user.uid, 'bookmarks'),
      orderBy('createdAt', 'desc'),
      limit(25)
    );
    const unsubBookmarks = onSnapshot(
      bookmarksQ,
      (snap) => {
        setBookmarks(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: String(raw.userId || ''),
              itemType: raw.itemType as StudentBookmarkDoc['itemType'],
              title: String(raw.title || ''),
              subtitle: String(raw.subtitle || ''),
              targetRoute: String(raw.targetRoute || ''),
              createdAtLabel: raw.createdAt?.toDate
                ? raw.createdAt.toDate().toLocaleDateString('en-IN')
                : 'Saved',
            };
          })
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/bookmarks`);
      }
    );

    const draftsQ = query(
      collection(db, 'users', user.uid, 'rtiDrafts'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const unsubDrafts = onSnapshot(
      draftsQ,
      (snap) => {
        setRtiDrafts(
          snap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              userId: String(raw.userId || ''),
              applicantName: String(raw.applicantName || ''),
              address: String(raw.address || ''),
              office: String(raw.office || ''),
              questions: String(raw.questions || ''),
              draftText: String(raw.draftText || ''),
              createdAtLabel: raw.createdAt?.toDate
                ? raw.createdAt.toDate().toLocaleDateString('en-IN')
                : 'Saved',
            };
          })
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/rtiDrafts`);
      }
    );

    const ticketsQ = query(
      collection(db, 'feedback'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const unsubTickets = onSnapshot(
      ticketsQ,
      (snap) => {
        setTickets(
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
                : 'Submitted',
            };
          })
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'feedback');
      }
    );

    return () => {
      cancelled = true;
      unsubBookmarks();
      unsubDrafts();
      unsubTickets();
    };
  }, [authReady, user]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const cleanName = displayName.trim().slice(0, 120);
    if (!cleanName) {
      onNotify('Display name is required.', 'error');
      return;
    }

    setSavingProfile(true);
    const ref = doc(db, 'users', user.uid);
    try {
      if (hasProfileDoc) {
        await updateDoc(ref, {
          displayName: cleanName,
          university: university.trim().slice(0, 140),
          programme,
          session: session.trim().slice(0, 40),
          registrationNo: registrationNo.trim().slice(0, 60),
          rollNo: rollNo.trim().slice(0, 60),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid: user.uid,
          displayName: cleanName,
          email: (user.email || '').slice(0, 160),
          university: university.trim().slice(0, 140),
          programme,
          session: session.trim().slice(0, 40),
          registrationNo: registrationNo.trim().slice(0, 60),
          rollNo: rollNo.trim().slice(0, 60),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setHasProfileDoc(true);
      }
      onNotify('Academic profile saved.');
    } catch (error) {
      handleFirestoreError(
        error,
        hasProfileDoc ? OperationType.UPDATE : OperationType.CREATE,
        `users/${user.uid}`
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDeleteBookmark = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', id));
      onNotify('Bookmark removed.');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/bookmarks/${id}`);
    }
  };

  const handleDeleteDraft = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'rtiDrafts', id));
      if (activeDraft?.id === id) setActiveDraft(null);
      onNotify('Saved RTI draft deleted.');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/rtiDrafts/${id}`);
    }
  };

  const openTargetRoute = (target: string) => {
    const [sec, sub] = target.split(':');
    if (sec === 'updates' && sub) {
      onNavigate({ section: 'updates', noticeId: sub });
      return;
    }
    onNavigate({ section: (sec as RouteState['section']) || 'home', subTab: sub });
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-[#57534E]">
        Checking Student Portal session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-[#E5DFD3] p-8 sm:p-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B91C1C] font-semibold">
            Student Login &amp; Personal Dashboard
          </p>
          <h1 className="font-display text-3xl font-bold text-[#1C1B18] mt-2 text-balance">
            Sign in to Your Mithilanetwork Student Dashboard
          </h1>
          <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
            अपने Google खाते से साइन इन करके अपना विश्वविद्यालय/सत्र प्रोफ़ाइल सहेजें, महत्वपूर्ण
            नोटिस व पोर्टल बुकमार्क करें, और अपने RTI आवेदन ड्राफ्ट सुरक्षित रखें।
          </p>

          {authError && (
            <p className="mt-4 p-3 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
              {authError}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void signInWithGoogle()}
              className="px-6 py-3 bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] disabled:opacity-50 cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Continue with Google'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ section: 'updates' })}
              className="text-sm font-medium text-[#57534E] hover:text-[#1C1B18] underline cursor-pointer"
            >
              Browse public notices without login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
            {isAdmin ? 'Administrator & Student Dashboard' : 'Authenticated Student Dashboard'}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#1C1B18] mt-1">
            {displayName || user.displayName || 'Student Workspace'}
          </h1>
          <p className="text-xs font-mono text-[#57534E] mt-1">{user.email}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate({ section: 'updates' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#B91C1C] text-white text-xs font-semibold hover:bg-[#991B1B] cursor-pointer"
            >
              <UserCheck className="w-4 h-4" /> Manage Notices
            </button>
          )}
          <button
            type="button"
            onClick={() => void logOut()}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D6CFC2] bg-white text-xs font-semibold text-[#1C1B18] hover:bg-[#F9F6F0] cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Academic Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-[#1C1B18]">
            Academic Profile
          </h2>
          {!profileLoaded ? (
            <p className="text-xs text-[#57534E]">Loading profile...</p>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                  Student Name
                </label>
                <input
                  required
                  minLength={1}
                  maxLength={120}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D6CFC2] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                  University / Board
                </label>
                <select
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
                >
                  {BIHAR_UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                  <option value="Bihar School Examination Board (BSEB)">
                    Bihar School Examination Board (BSEB)
                  </option>
                  <option value="Central Board of Secondary Education (CBSE)">
                    Central Board of Secondary Education (CBSE)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    Programme
                  </label>
                  <select
                    value={programme}
                    onChange={(e) =>
                      setProgramme(e.target.value as StudentProfileDoc['programme'])
                    }
                    className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
                  >
                    {PROGRAMMES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    Academic Session
                  </label>
                  <input
                    maxLength={40}
                    value={session}
                    onChange={(e) => setSession(e.target.value)}
                    placeholder="e.g., 2024–2028"
                    className="w-full px-3 py-2 border border-[#D6CFC2] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    Registration No.
                  </label>
                  <input
                    maxLength={60}
                    value={registrationNo}
                    onChange={(e) => setRegistrationNo(e.target.value)}
                    className="w-full px-3 py-2 border border-[#D6CFC2] text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                    University Roll No.
                  </label>
                  <input
                    maxLength={60}
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    className="w-full px-3 py-2 border border-[#D6CFC2] text-sm font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full py-2.5 bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] disabled:opacity-50 cursor-pointer"
              >
                {savingProfile ? 'Saving Profile...' : 'Save Academic Profile'}
              </button>
            </>
          )}
        </form>

        {/* Bookmarks, Saved RTI Drafts & Support Tickets */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white border border-[#E5DFD3] p-6">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3 mb-4">
              <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                Saved Bookmarks ({bookmarks.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'updates' })}
                className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                Browse Notices →
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <p className="text-sm text-[#57534E]">
                No saved notices or portals yet. Click Bookmark on any notice, guide, or university.
              </p>
            ) : (
              <div className="divide-y divide-[#EFEAE0]">
                {bookmarks.map((bm) => (
                  <div key={bm.id} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono uppercase text-[#57534E]">
                        {bm.itemType} · {bm.createdAtLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => openTargetRoute(bm.targetRoute)}
                        className="text-left text-sm font-semibold text-[#1C1B18] hover:text-[#B91C1C] cursor-pointer mt-0.5"
                      >
                        {bm.title}
                      </button>
                      <p className="text-xs text-[#57534E]">{bm.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteBookmark(bm.id)}
                      aria-label={`Remove ${bm.title}`}
                      className="text-[#78716C] hover:text-[#B91C1C] cursor-pointer p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E5DFD3] p-6">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3 mb-4">
              <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                Saved RTI Drafts ({rtiDrafts.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'tools', subTab: 'rti' })}
                className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                New RTI Draft →
              </button>
            </div>

            {rtiDrafts.length === 0 ? (
              <p className="text-sm text-[#57534E]">
                No RTI drafts saved yet. Use the RTI Act 2005 generator to prepare and save applications.
              </p>
            ) : (
              <div className="space-y-3">
                {rtiDrafts.map((draft) => (
                  <div key={draft.id} className="border border-[#EFEAE0] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-[#57534E]">{draft.createdAtLabel}</p>
                        <p className="font-semibold text-sm text-[#1C1B18] mt-0.5">
                          {draft.office}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDraft(activeDraft?.id === draft.id ? null : draft)
                          }
                          className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                        >
                          {activeDraft?.id === draft.id ? 'Hide' : 'View'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteDraft(draft.id)}
                          aria-label="Delete RTI draft"
                          className="text-[#78716C] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {activeDraft?.id === draft.id && (
                      <pre className="mt-3 pt-3 border-t border-[#EFEAE0] whitespace-pre-wrap font-sans text-xs text-[#57534E]">
                        {draft.draftText}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-[#E5DFD3] p-6">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3 mb-4">
              <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                My Helpdesk &amp; Feedback Tickets ({tickets.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'info', subTab: 'feedback' })}
                className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                Submit Report →
              </button>
            </div>

            {tickets.length === 0 ? (
              <p className="text-sm text-[#57534E]">You have not submitted any feedback tickets.</p>
            ) : (
              <div className="divide-y divide-[#EFEAE0]">
                {tickets.map((t) => (
                  <div key={t.id} className="py-3">
                    <p className="text-xs font-mono uppercase text-[#57534E]">
                      <span
                        className={
                          t.status === 'Resolved'
                            ? 'text-[#0F766E] font-semibold'
                            : 'text-[#B45309] font-semibold'
                        }
                      >
                        {t.status}
                      </span>
                      {' · '}
                      {t.issueType}
                      {' · '}
                      {t.createdAtLabel}
                    </p>
                    <p className="text-sm text-[#1C1B18] mt-1">{t.message}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
