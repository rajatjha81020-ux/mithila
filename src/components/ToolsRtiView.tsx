import { useState, type FormEvent } from 'react';
import { Bookmark, Calculator, Check, Copy, FileText } from 'lucide-react';
import { addDoc, collection, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase.ts';
import { useFirebase } from '../context/FirebaseContext.tsx';
import { RTI_OFFICES, generateRtiDraftText } from '../data/mithilaCatalog.ts';
import type { RouteState, ToolsTab } from '../types/portal.ts';
import { OperationType, handleFirestoreError } from '../utils/firestoreErrors.ts';

interface ToolsRtiViewProps {
  activeTab: ToolsTab;
  onTabChange: (tab: ToolsTab) => void;
  onNotify: (message: string, tone?: 'info' | 'error') => void;
  onNavigate: (next: RouteState) => void;
}

export function ToolsRtiView({
  activeTab,
  onTabChange,
  onNotify,
  onNavigate,
}: ToolsRtiViewProps) {
  const { user } = useFirebase();

  // Percentage Calculator state
  const [marks, setMarks] = useState('420');
  const [total, setTotal] = useState('500');
  const [percentResult, setPercentResult] = useState<{
    formatted: string;
    division: string;
  } | null>(null);
  const [calcLoading, setCalcLoading] = useState(false);

  // Age Calculator state
  const [dob, setDob] = useState('2004-05-15');
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().slice(0, 10));
  const [ageResult, setAgeResult] = useState<string | null>(null);

  // RTI Generator state
  const [applicantName, setApplicantName] = useState(user?.displayName || '');
  const [address, setAddress] = useState('');
  const [office, setOffice] = useState(RTI_OFFICES[0]);
  const [questions, setQuestions] = useState(
    'सत्र 2022-25 के स्नातक परीक्षा परिणाम की उत्तर-पुस्तिका की प्रमाणित प्रतिलिपि उपलब्ध कराई जाए।\nअंकपत्र सुधार आवेदन की वर्तमान स्थिति से अवगत कराया जाए।'
  );
  const [draftText, setDraftText] = useState('');
  const [rtiLoading, setRtiLoading] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCalculatePercent = async (e: FormEvent) => {
    e.preventDefault();
    setCalcLoading(true);
    try {
      const res = await fetch('/api/tools/percentage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marks: Number(marks), total: Number(total) }),
      });
      const data = (await res.json()) as {
        formatted?: string;
        division?: string;
        error?: string;
      };
      if (!res.ok) {
        onNotify(data.error || 'Invalid marks entered.', 'error');
        return;
      }
      if (data.formatted && data.division) {
        setPercentResult({ formatted: data.formatted, division: data.division });
      }
    } catch {
      const m = Number(marks);
      const t = Number(total);
      if (t > 0 && m >= 0 && m <= t) {
        const pct = (m / t) * 100;
        setPercentResult({
          formatted: `${pct.toFixed(2)}%`,
          division: pct >= 60 ? 'First Division' : pct >= 45 ? 'Second Division' : 'Pass',
        });
      }
    } finally {
      setCalcLoading(false);
    }
  };

  const handleCalculateAge = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tools/age', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dob, asOfDate }),
      });
      const data = (await res.json()) as { formatted?: string; error?: string };
      if (!res.ok) {
        onNotify(data.error || 'कृपया मान्य जन्मतिथि चुनें।', 'error');
        return;
      }
      setAgeResult(data.formatted || null);
    } catch {
      const d = new Date(dob);
      const ref = new Date(asOfDate);
      if (!Number.isNaN(d.getTime()) && !Number.isNaN(ref.getTime()) && d <= ref) {
        const years = ref.getFullYear() - d.getFullYear();
        setAgeResult(`लगभग ${years} वर्ष`);
      }
    }
  };

  const handleGenerateRti = async (e: FormEvent) => {
    e.preventDefault();
    setRtiLoading(true);
    try {
      const res = await fetch('/api/rti/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName: applicantName || user?.displayName || 'विद्यार्थी',
          address: address || 'दरभंगा, बिहार',
          office,
          questions,
        }),
      });
      const data = (await res.json()) as { draftText?: string; error?: string };
      if (!res.ok) {
        onNotify(data.error || 'कृपया सभी RTI विवरण भरें।', 'error');
        return;
      }
      setDraftText(data.draftText || '');
      onNotify('RTI Act 2005 Section 6(1) draft generated.');
    } catch {
      setDraftText(
        generateRtiDraftText({
          applicantName: applicantName || 'विद्यार्थी',
          address: address || 'दरभंगा, बिहार',
          office,
          questions,
        })
      );
    } finally {
      setRtiLoading(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!draftText) return;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      onNotify('RTI draft copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Please select and copy the text manually.', 'error');
    }
  };

  const handleSaveRtiToAccount = async () => {
    if (!user) {
      onNotify('Please sign in via Student Portal to save RTI drafts to your account.', 'error');
      onNavigate({ section: 'portal' });
      return;
    }
    if (!draftText || draftText.trim().length < 10) {
      onNotify('Generate an RTI draft before saving.', 'error');
      return;
    }
    setSavingDraft(true);
    const userRef = doc(db, 'users', user.uid);
    try {
      // Ensure parent /users/{uid} exists to satisfy Firestore Master Gate rule
      const profileSnap = await getDoc(userRef);
      if (!profileSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: (user.displayName || 'Student').slice(0, 120),
          email: (user.email || '').slice(0, 160),
          university: 'Lalit Narayan Mithila University (LNMU)',
          programme: 'UG',
          session: '2024-28',
          registrationNo: '',
          rollNo: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await addDoc(collection(db, 'users', user.uid, 'rtiDrafts'), {
        userId: user.uid,
        applicantName: (applicantName || user.displayName || 'Student').trim().slice(0, 120),
        address: (address || 'Darbhanga, Bihar').trim().slice(0, 300),
        office: office.trim().slice(0, 180),
        questions: questions.trim().slice(0, 1500),
        draftText: draftText.trim().slice(0, 3500),
        createdAt: serverTimestamp(),
      });
      onNotify('RTI draft saved to your Student Dashboard.');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/rtiDrafts`);
    } finally {
      setSavingDraft(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5DFD3] pb-6 mb-6">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#1E3A8A] font-semibold">
          Student Utilities &amp; Legal Rights
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] mt-1 text-balance">
          Student Calculators &amp; RTI Draft Generator
        </h1>
        <p className="text-sm text-[#57534E] mt-2 max-w-2xl">
          प्रतिशत व आयु गणना उपकरण, तथा सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत हिंदी आवेदन ड्राफ्ट जनरेटर।
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => onTabChange('rti')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border cursor-pointer ${
            activeTab === 'rti'
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18]'
          }`}
        >
          <FileText className="w-4 h-4" /> RTI Draft Generator
        </button>
        <button
          type="button"
          onClick={() => onTabChange('calculators')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border cursor-pointer ${
            activeTab === 'calculators'
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-white text-[#57534E] border-[#E5DFD3] hover:border-[#1C1B18]'
          }`}
        >
          <Calculator className="w-4 h-4" /> Percentage &amp; Age Calculators
        </button>
      </div>

      {activeTab === 'rti' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleGenerateRti}
            className="lg:col-span-6 bg-white border border-[#E5DFD3] p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">
              RTI Act 2005 — Section 6(1) Form
            </h2>
            <p className="text-xs text-[#57534E]">
              आवेदन भेजने से पहले संबंधित जन सूचना अधिकारी (PIO), ₹10 पोस्टल ऑर्डर/फीस और पते की पुष्टि करें।
            </p>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                आपका पूरा नाम (Applicant Name)
              </label>
              <input
                required
                minLength={2}
                maxLength={120}
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="जैसे: राहुल कुमार झा"
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                डाक पता (Postal Address)
              </label>
              <input
                required
                minLength={2}
                maxLength={300}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="ग्राम/मोहल्ला, जिला, पिनकोड"
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                किस कार्यालय को (Public Authority / PIO Office)
              </label>
              <select
                value={office}
                onChange={(e) => setOffice(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm"
              >
                {RTI_OFFICES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                आपके सवाल — हर लाइन में एक प्रश्न लिखें
              </label>
              <textarea
                required
                minLength={3}
                maxLength={1500}
                rows={5}
                value={questions}
                onChange={(e) => setQuestions(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={rtiLoading}
              className="w-full py-2.5 bg-[#B91C1C] text-white text-sm font-semibold hover:bg-[#991B1B] disabled:opacity-50 cursor-pointer"
            >
              {rtiLoading ? 'Generating Draft...' : 'RTI Draft तैयार करें'}
            </button>
          </form>

          <div className="lg:col-span-6 bg-white border border-[#E5DFD3] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DFD3] pb-4 mb-4">
              <div>
                <p className="text-xs font-mono uppercase text-[#57534E]">Formatted Output</p>
                <h2 className="font-display text-xl font-bold text-[#1C1B18]">
                  Generated Application Draft
                </h2>
              </div>

              {draftText && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D6CFC2] text-xs font-semibold text-[#1C1B18] hover:bg-[#F9F6F0] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Draft'}
                  </button>
                  <button
                    type="button"
                    disabled={savingDraft}
                    onClick={handleSaveRtiToAccount}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-xs font-semibold hover:bg-[#172554] disabled:opacity-50 cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {savingDraft ? 'Saving...' : 'Save to Account'}
                  </button>
                </div>
              )}
            </div>

            {draftText ? (
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#1C1B18] bg-[#F9F6F0] border border-[#E5DFD3] p-5 leading-relaxed">
                {draftText}
              </pre>
            ) : (
              <div className="bg-[#F9F6F0] border border-[#E5DFD3] p-8 text-center">
                <p className="text-sm text-[#57534E]">
                  बाईं ओर अपना विवरण और प्रश्न भरकर &ldquo;RTI Draft तैयार करें&rdquo; पर क्लिक करें। आपका
                  प्रारूप यहाँ तैयार दिखेगा।
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <form
            onSubmit={handleCalculatePercent}
            className="bg-white border border-[#E5DFD3] p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">
              Percentage &amp; Division Calculator
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                प्राप्त अंक (Obtained Marks)
              </label>
              <input
                type="number"
                min={0}
                step="any"
                required
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                कुल अंक (Maximum Total Marks)
              </label>
              <input
                type="number"
                min={1}
                step="any"
                required
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm font-mono tabular-nums"
              />
            </div>
            <button
              type="submit"
              disabled={calcLoading}
              className="px-5 py-2.5 bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] cursor-pointer"
            >
              {calcLoading ? 'Calculating...' : 'Calculate Percentage'}
            </button>

            {percentResult && (
              <div className="bg-[#F9F6F0] border border-[#E5DFD3] p-4 mt-4">
                <p className="text-xs font-mono uppercase text-[#57534E]">Calculated Result</p>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#B91C1C] mt-1">
                  {percentResult.formatted}
                </p>
                <p className="text-sm font-medium text-[#1C1B18] mt-0.5">
                  {percentResult.division}
                </p>
              </div>
            )}
          </form>

          <form
            onSubmit={handleCalculateAge}
            className="bg-white border border-[#E5DFD3] p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#1C1B18]">
              Age Calculator (Exam Eligibility)
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                जन्मतिथि (Date of Birth)
              </label>
              <input
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1C1B18] mb-1">
                संदर्भ तिथि (Age as on Date)
              </label>
              <input
                type="date"
                required
                value={asOfDate}
                onChange={(e) => setAsOfDate(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#D6CFC2] bg-white text-sm font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] cursor-pointer"
            >
              Calculate Exact Age
            </button>

            {ageResult && (
              <div className="bg-[#F9F6F0] border border-[#E5DFD3] p-4 mt-4">
                <p className="text-xs font-mono uppercase text-[#57534E]">Exact Age</p>
                <p className="font-display text-xl font-bold text-[#0F766E] mt-1">{ageResult}</p>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
