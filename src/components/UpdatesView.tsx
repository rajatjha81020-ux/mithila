import { useMemo, useState, type FormEvent } from 'react';
import {
  Bookmark,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase.ts';
import { useFirebase } from '../context/FirebaseContext.tsx';
import {
  CURATED_NOTICES,
  type NoticeCategory,
  type NoticePriority,
} from '../data/mithilaCatalog.ts';
import type { LiveNotice, RouteState } from '../types/portal.ts';
import { OperationType, handleFirestoreError } from '../utils/firestoreErrors.ts';

interface UpdatesViewProps {
  notices: LiveNotice[];
  initialQuery?: string;
  selectedNoticeId?: string;
  onSelectNotice: (id?: string) => void;
  onBookmark: (item: {
    itemType: 'Notice';
    title: string;
    subtitle: string;
    targetRoute: string;
  }) => Promise<void>;
  onNotify: (message: string, tone?: 'info' | 'error') => void;
  onNavigate: (next: RouteState) => void;
}

const CATEGORIES: Array<'All' | NoticeCategory> = [
  'All',
  'Admission',
  'Examination',
  'Results',
  'Admit Cards',
  'Scholarship',
  'Boards',
  'NET',
  'Governor',
  'General',
];

const PRIORITIES: NoticePriority[] = ['Normal', 'Important', 'Urgent'];

export function UpdatesView({
  notices,
  initialQuery = '',
  selectedNoticeId,
  onSelectNotice,
  onBookmark,
  onNotify,
  onNavigate,
}: UpdatesViewProps) {
  const { user, isAdmin } = useFirebase();
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState<'All' | NoticeCategory>('All');
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const [title, setTitle] = useState('');
  const [formCategory, setFormCategory] = useState<NoticeCategory>('Admission');
  const [authority, setAuthority] = useState('Lalit Narayan Mithila University, Darbhanga');
  const [summary, setSummary] = useState('');
  const [importantDates, setImportantDates] = useState('');
  const [affectedGroup, setAffectedGroup] = useState('');
  const [sourceUrl, setSourceUrl] = useState('https://www.lnmu.ac.in/');
  const [priority, setPriority] = useState<NoticePriority>('Important');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notices.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authority.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [notices, category, search]);

  const activeNotice = useMemo(
    () => notices.find((n) => n.id === selectedNoticeId) || null,
    [notices, selectedNoticeId]
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setFormCategory('Admission');
    setAuthority('Lalit Narayan Mithila University, Darbhanga');
    setSummary('');
    setImportantDates('');
    setAffectedGroup('');
    setSourceUrl('https://www.lnmu.ac.in/');
    setPriority('Important');
  };

  const startEdit = (notice: LiveNotice) => {
    setEditingId(notice.id);
    setTitle(notice.title);
    setFormCategory(notice.category);
    setAuthority(notice.authority);
    setSummary(notice.summary);
    setImportantDates(notice.importantDates || '');
    setAffectedGroup(notice.affectedGroup || '');
    setSourceUrl(notice.sourceUrl || '');
    setPriority(notice.priority);
    setShowEditor(true);
  };

  const handleSaveNotice = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;

    const cleanTitle = title.trim().slice(0, 200);
    const cleanAuthority = authority.trim().slice(0, 140);
    const cleanSummary = summary.trim().slice(0, 1200);
    const cleanDates = importantDates.trim().slice(0, 200);
    const cleanGroup = affectedGroup.trim().slice(0, 150);
    const cleanUrl = sourceUrl.trim().slice(0, 400);

    if (cleanTitle.length < 3 || cleanAuthority.length < 2 || cleanSummary.length < 5) {
      onNotify('Please provide a valid title, issuing authority, and notice summary.', 'error');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const ref = doc(db, 'notices', editingId);
        await updateDoc(ref, {
          title: cleanTitle,
          category: formCategory,
          authority: cleanAuthority,
          summary: cleanSummary,
          importantDates: cleanDates,
          affectedGroup: cleanGroup,
          sourceUrl: cleanUrl,
          priority,
          updatedAt: serverTimestamp(),
        });
        onNotify('Notice updated successfully.');
      } else {
        await addDoc(collection(db, 'notices'), {
          title: cleanTitle,
          category: formCategory,
          authority: cleanAuthority,
          summary: cleanSummary,
          importantDates: cleanDates,
          affectedGroup: cleanGroup,
          sourceUrl: cleanUrl,
          priority,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        onNotify('Notice published to live feed.');
      }
      resetForm();
      setShowEditor(false);
    } catch (error) {
      handleFirestoreError(error, editingId ? OperationType.UPDATE : OperationType.CREATE, 'notices');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'notices', id));
      if (selectedNoticeId === id) {
        onSelectNotice(undefined);
      }
      onNotify('Notice removed from live feed.');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `notices/${id}`);
    }
  };

  const handleSeedCurated = async () => {
    if (!user || !isAdmin) return;
    setSeeding(true);
    try {
      const batch = writeBatch(db);
      for (const item of CURATED_NOTICES.slice(0, 7)) {
        const ref = doc(db, 'notices', item.id);
        batch.set(ref, {
          title: item.title.slice(0, 200),
          category: item.category,
          authority: item.authority.slice(0, 140),
          summary: item.summary.slice(0, 1200),
          importantDates: item.importantDates.slice(0, 200),
          affectedGroup: item.affectedGroup.slice(0, 150),
          sourceUrl: item.sourceUrl.slice(0, 400),
          priority: item.priority,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      onNotify('Seeded 7 curated Mithilanetwork notices into Firestore.');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'notices');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="border-b border-[#E5DFD3] pb-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#B91C1C] font-semibold">
            Updates &amp; Notice Archive
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1 text-balance">
            Latest Notices &amp; Official Bulletins
          </h1>
          <p className="text-sm text-[#57534E] mt-2 max-w-2xl">
            विश्वविद्यालय, स्कूल बोर्ड (BSEB/CBSE), छात्रवृत्ति और राष्ट्रीय परीक्षाओं से संबंधित नवीनतम अधिसूचनाएँ व अभिलेखागार।
          </p>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowEditor((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#B91C1C] text-white text-sm font-medium hover:bg-[#991B1B] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {showEditor ? 'Close Notice Form' : 'Publish Notice'}
            </button>
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedCurated}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1E3A8A] text-[#1E3A8A] text-sm font-medium hover:bg-[#1E3A8A]/5 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {seeding ? 'Seeding...' : 'Seed Curated Notices'}
            </button>
          </div>
        )}
      </div>

      {/* Admin Notice Composer */}
      {isAdmin && showEditor && (
        <form
          onSubmit={handleSaveNotice}
          className="bg-white border border-[#1E3A8A] p-6 mb-8 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">
              {editingId ? 'Edit Live Notice' : 'Publish New Notice'}
            </h2>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowEditor(false);
              }}
              className="text-sm text-[#57534E] hover:text-[#1C1B18] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                Notice Headline (min 3, max 200 chars)
              </label>
              <input
                required
                minLength={3}
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., LNMU UG Sem-3 Exam Form Extended"
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                Issuing Authority
              </label>
              <input
                required
                minLength={2}
                maxLength={140}
                value={authority}
                onChange={(e) => setAuthority(e.target.value)}
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">Category</label>
              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as NoticeCategory)}
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as NoticePriority)}
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                Important Dates / Deadline
              </label>
              <input
                maxLength={200}
                value={importantDates}
                onChange={(e) => setImportantDates(e.target.value)}
                placeholder="e.g., Apply online by 25th of this month"
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                Affected Programme / Group
              </label>
              <input
                maxLength={150}
                value={affectedGroup}
                onChange={(e) => setAffectedGroup(e.target.value)}
                placeholder="e.g., UG CBCS Session 2024–28"
                className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
              Official Source URL
            </label>
            <input
              type="url"
              maxLength={400}
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
              Notice Summary &amp; Instructions
            </label>
            <textarea
              required
              minLength={5}
              maxLength={1200}
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Write clear instructions for students in Hindi or English..."
              className="w-full px-3 py-2 border border-[#D6CFC2] bg-white text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Update Notice' : 'Publish Notice'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Category Filter */}
      <div className="space-y-4 mb-8">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter notices by university, exam, scholarship, or keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D6CFC2] text-sm focus:outline-none focus:border-[#1E3A8A]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#1C1B18] text-white border-[#1C1B18]'
                  : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Split Archive List + Detail Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className={activeNotice ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-5'}>
          {filtered.length === 0 ? (
            <div className="col-span-full bg-white border border-[#E5DFD3] p-8 text-center">
              <p className="text-sm text-[#57534E]">
                कोई मिलान करने वाली अधिसूचना नहीं मिली। खोज शब्द या श्रेणी बदलकर पुनः प्रयास करें।
              </p>
            </div>
          ) : (
            filtered.map((notice) => {
              const isSelected = activeNotice?.id === notice.id;
              return (
                <article
                  key={notice.id}
                  className={`bg-white border p-5 transition-colors ${
                    isSelected ? 'border-[#B91C1C]' : 'border-[#E5DFD3]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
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
                      {notice.createdAtLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onBookmark({
                          itemType: 'Notice',
                          title: notice.title,
                          subtitle: `${notice.authority} · ${notice.category}`,
                          targetRoute: `updates:${notice.id}`,
                        })
                      }
                      aria-label={`Bookmark ${notice.title}`}
                      className="text-[#57534E] hover:text-[#B91C1C] cursor-pointer shrink-0"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectNotice(notice.id)}
                    className="text-left font-display text-lg font-bold text-[#1C1B18] hover:text-[#1E3A8A] cursor-pointer block"
                  >
                    {notice.title}
                  </button>
                  <p className="text-xs font-medium text-[#1E3A8A] mt-1">{notice.authority}</p>
                  <p className="text-sm text-[#57534E] mt-2 line-clamp-3 leading-relaxed">
                    {notice.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#F0EAE0] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectNotice(notice.id)}
                      className="text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Read Full Notice →
                    </button>

                    {isAdmin && notice.isLive && (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => startEdit(notice)}
                          className="inline-flex items-center gap-1 text-xs text-[#1E3A8A] hover:underline cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNotice(notice.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Notice Detail Reader Template */}
        {activeNotice && (
          <aside className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 lg:sticky lg:top-24">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD3] pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#B91C1C] font-semibold">
                  Notice Detail · {activeNotice.category}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1C1B18] mt-1">
                  {activeNotice.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectNotice(undefined)}
                aria-label="Close notice detail"
                className="p-1.5 border border-[#E5DFD3] text-[#57534E] hover:text-[#1C1B18] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-sm">
              <div>
                <p className="text-xs font-mono uppercase text-[#78716C]">Issuing Authority</p>
                <p className="font-semibold text-[#1C1B18] mt-0.5">{activeNotice.authority}</p>
              </div>

              {activeNotice.affectedGroup && (
                <div>
                  <p className="text-xs font-mono uppercase text-[#78716C]">Affected Students</p>
                  <p className="text-[#1C1B18] mt-0.5">{activeNotice.affectedGroup}</p>
                </div>
              )}

              {activeNotice.importantDates && (
                <div>
                  <p className="text-xs font-mono uppercase text-[#78716C]">Important Dates</p>
                  <p className="text-[#B45309] font-medium mt-0.5">{activeNotice.importantDates}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-mono uppercase text-[#78716C]">Summary &amp; Guidance</p>
                <p className="text-[#57534E] leading-relaxed mt-1 whitespace-pre-line">
                  {activeNotice.summary}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap gap-3">
              {activeNotice.sourceUrl && (
                <a
                  href={activeNotice.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold hover:bg-[#172554]"
                >
                  Open Official Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() =>
                  onBookmark({
                    itemType: 'Notice',
                    title: activeNotice.title,
                    subtitle: `${activeNotice.authority} · ${activeNotice.category}`,
                    targetRoute: `updates:${activeNotice.id}`,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D6CFC2] text-xs font-semibold text-[#1C1B18] hover:bg-[#F9F6F0] cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" /> Save to Dashboard
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ section: 'info', subTab: 'feedback' })}
                className="text-xs font-semibold text-[#57534E] hover:text-[#1C1B18] underline cursor-pointer ml-auto self-center"
              >
                Report correction
              </button>
            </div>

            <p className="mt-5 text-xs text-[#78716C] bg-[#F9F6F0] border border-[#E5DFD3] p-3">
              महत्वपूर्ण: आवेदन, शुल्क या तिथि से जुड़ा अंतिम निर्णय लेने से पहले संबंधित विश्वविद्यालय/बोर्ड की आधिकारिक अधिसूचना अवश्य देखें।
            </p>
          </aside>
        )}
      </div>
    </div>
  );
}
