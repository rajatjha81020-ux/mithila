import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { AcademicsView } from './components/AcademicsView.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { HomeView } from './components/HomeView.tsx';
import { InfoHelpdeskView } from './components/InfoHelpdeskView.tsx';
import { InstitutionsView } from './components/InstitutionsView.tsx';
import { Layout } from './components/Layout.tsx';
import { StudentPortalView } from './components/StudentPortalView.tsx';
import { SupportView } from './components/SupportView.tsx';
import { ToolsRtiView } from './components/ToolsRtiView.tsx';
import { UpdatesView } from './components/UpdatesView.tsx';
import { FirebaseProvider, useFirebase } from './context/FirebaseContext.tsx';
import { CURATED_NOTICES, type NoticeCategory, type NoticePriority } from './data/mithilaCatalog.ts';
import { db } from './firebase.ts';
import type {
  AcademicsTab,
  InfoTab,
  InstitutionsTab,
  LiveNotice,
  MainSection,
  RouteState,
  SupportTab,
  ToolsTab,
} from './types/portal.ts';
import { OperationType, handleFirestoreError } from './utils/firestoreErrors.ts';

function parseHashRoute(): RouteState {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (!hash) return { section: 'home' };
  const [sectionRaw, subRaw] = hash.split(':');
  const validSections: MainSection[] = [
    'home',
    'updates',
    'academics',
    'institutions',
    'support',
    'tools',
    'portal',
    'info',
  ];
  const section = validSections.includes(sectionRaw as MainSection)
    ? (sectionRaw as MainSection)
    : 'home';

  if (section === 'updates' && subRaw) {
    return { section, noticeId: subRaw };
  }
  return { section, subTab: subRaw };
}

function MithilanetworkApp() {
  const { user, authReady } = useFirebase();
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [liveNotices, setLiveNotices] = useState<LiveNotice[]>([]);
  const [toast, setToast] = useState<{ message: string; tone?: 'info' | 'error' } | null>(null);

  const showToast = useCallback((message: string, tone: 'info' | 'error' = 'info') => {
    setToast({ message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Sync URL hash with route state
  const navigate = useCallback((next: RouteState) => {
    setRoute(next);
    const nextHash =
      next.section === 'home'
        ? ''
        : next.noticeId
          ? `#${next.section}:${next.noticeId}`
          : next.subTab
            ? `#${next.section}:${next.subTab}`
            : `#${next.section}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Subscribe to public Firestore notices once auth initialization resolves
  useEffect(() => {
    if (!authReady) return;
    const q = query(
      collection(db, 'notices'),
      orderBy('createdAt', 'desc'),
      limit(25)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: LiveNotice[] = snapshot.docs.map((d) => {
          const raw = d.data();
          return {
            id: d.id,
            title: String(raw.title || ''),
            category: (raw.category || 'General') as NoticeCategory,
            authority: String(raw.authority || ''),
            summary: String(raw.summary || ''),
            importantDates: raw.importantDates ? String(raw.importantDates) : undefined,
            affectedGroup: raw.affectedGroup ? String(raw.affectedGroup) : undefined,
            sourceUrl: raw.sourceUrl ? String(raw.sourceUrl) : undefined,
            priority: (raw.priority || 'Normal') as NoticePriority,
            authorUid: String(raw.authorUid || ''),
            createdAtLabel: raw.createdAt?.toDate
              ? raw.createdAt.toDate().toLocaleDateString('en-IN')
              : 'Live Notice',
            isLive: true,
          };
        });
        setLiveNotices(docs);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'notices');
      }
    );
    return () => unsubscribe();
  }, [authReady]);

  // Merge live Firestore notices with curated baseline notices (deduplicated by id)
  const mergedNotices = useMemo<LiveNotice[]>(() => {
    const liveIds = new Set(liveNotices.map((n) => n.id));
    const curatedFallback: LiveNotice[] = CURATED_NOTICES.filter(
      (c) => !liveIds.has(c.id)
    ).map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      authority: c.authority,
      summary: c.summary,
      importantDates: c.importantDates,
      affectedGroup: c.affectedGroup,
      sourceUrl: c.sourceUrl,
      priority: c.priority,
      authorUid: 'curated',
      createdAtLabel: c.publishedLabel,
      isLive: false,
    }));
    return [...liveNotices, ...curatedFallback];
  }, [liveNotices]);

  const handleBookmark = useCallback(
    async (item: {
      itemType: 'Notice' | 'Portal' | 'University' | 'Guide';
      title: string;
      subtitle: string;
      targetRoute: string;
    }) => {
      if (!user) {
        showToast('Sign in via Student Portal to bookmark notices and guides.', 'error');
        navigate({ section: 'portal' });
        return;
      }

      const userRef = doc(db, 'users', user.uid);
      try {
        // Ensure parent /users/{uid} profile exists for Firestore Master Gate
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            uid: user.uid,
            displayName: (user.displayName || 'Student').slice(0, 120),
            email: (user.email || '').slice(0, 160),
            university: 'Lalit Narayan Mithila University (LNMU)',
            programme: 'UG',
            session: '2024–2028',
            registrationNo: '',
            rollNo: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        await addDoc(collection(db, 'users', user.uid, 'bookmarks'), {
          userId: user.uid,
          itemType: item.itemType,
          title: item.title.trim().slice(0, 180),
          subtitle: item.subtitle.trim().slice(0, 220),
          targetRoute: item.targetRoute.trim().slice(0, 300),
          createdAt: serverTimestamp(),
        });
        showToast('Saved to your Student Dashboard bookmarks.');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/bookmarks`);
      }
    },
    [user, navigate, showToast]
  );

  return (
    <Layout
      route={route}
      onNavigate={navigate}
      toast={toast}
      onDismissToast={() => setToast(null)}
    >
      {route.section === 'home' && (
        <HomeView notices={mergedNotices} onNavigate={navigate} />
      )}

      {route.section === 'updates' && (
        <UpdatesView
          notices={mergedNotices}
          initialQuery={route.searchQuery || ''}
          selectedNoticeId={route.noticeId}
          onSelectNotice={(id) =>
            navigate({ section: 'updates', noticeId: id, searchQuery: route.searchQuery })
          }
          onBookmark={handleBookmark}
          onNotify={showToast}
          onNavigate={navigate}
        />
      )}

      {route.section === 'academics' && (
        <AcademicsView
          activeTab={(route.subTab as AcademicsTab) || 'admission'}
          notices={mergedNotices}
          onTabChange={(tab) => navigate({ section: 'academics', subTab: tab })}
          onBookmark={handleBookmark}
          onNavigate={navigate}
        />
      )}

      {route.section === 'institutions' && (
        <InstitutionsView
          activeTab={(route.subTab as InstitutionsTab) || 'universities'}
          onTabChange={(tab) => navigate({ section: 'institutions', subTab: tab })}
          onBookmark={handleBookmark}
          onNavigate={navigate}
        />
      )}

      {route.section === 'support' && (
        <SupportView
          activeTab={(route.subTab as SupportTab) || 'scholarships'}
          onTabChange={(tab) => navigate({ section: 'support', subTab: tab })}
          onBookmark={handleBookmark}
          onNavigate={navigate}
        />
      )}

      {route.section === 'tools' && (
        <ToolsRtiView
          activeTab={(route.subTab as ToolsTab) || 'rti'}
          onTabChange={(tab) => navigate({ section: 'tools', subTab: tab })}
          onNotify={showToast}
          onNavigate={navigate}
        />
      )}

      {route.section === 'portal' && (
        <StudentPortalView onNotify={showToast} onNavigate={navigate} />
      )}

      {route.section === 'info' && (
        <InfoHelpdeskView
          activeTab={(route.subTab as InfoTab) || 'feedback'}
          onTabChange={(tab) => navigate({ section: 'info', subTab: tab })}
          onNotify={showToast}
          onNavigate={navigate}
        />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <MithilanetworkApp />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
