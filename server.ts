import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  BIHAR_UNIVERSITIES,
  COLLEGES_HIGHLIGHTS,
  CURATED_NOTICES,
  INSTITUTIONAL_SECTIONS,
  POLICY_PAGES,
  RTI_OFFICES,
  STUDENT_FAQS,
  STUDENT_GUIDES,
  generateRtiDraftText,
} from './src/data/mithilaCatalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);

interface FirebaseClientConfig {
  projectId?: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseConfig(): FirebaseClientConfig {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const raw = fs.readFileSync(configPath, 'utf8');
      return JSON.parse(raw) as FirebaseClientConfig;
    }
  } catch {
    // Fallback to empty config if not yet provisioned
  }
  return {};
}

const firebaseConfig = loadFirebaseConfig();

interface FirestoreStringValue {
  stringValue?: string;
  timestampValue?: string;
}

interface FirestoreRestDoc {
  name?: string;
  fields?: Record<string, FirestoreStringValue>;
  createTime?: string;
  updateTime?: string;
}

function mapRestNotice(doc: FirestoreRestDoc) {
  const f = doc.fields || {};
  const nameParts = (doc.name || '').split('/');
  const id = nameParts[nameParts.length - 1] || '';
  return {
    id,
    title: f.title?.stringValue || '',
    category: f.category?.stringValue || 'General',
    authority: f.authority?.stringValue || '',
    summary: f.summary?.stringValue || '',
    importantDates: f.importantDates?.stringValue || '',
    affectedGroup: f.affectedGroup?.stringValue || '',
    sourceUrl: f.sourceUrl?.stringValue || '',
    priority: f.priority?.stringValue || 'Normal',
    createdAt: f.createdAt?.timestampValue || doc.createTime || '',
    updatedAt: f.updatedAt?.timestampValue || doc.updateTime || '',
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '250kb' }));

  // Health Check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      portal: 'Mithilanetwork',
      databaseConfigured: Boolean(firebaseConfig.projectId && firebaseConfig.firestoreDatabaseId),
      timestamp: new Date().toISOString(),
    });
  });

  // Full Structured Directory & Information Catalog
  app.get('/api/catalog', (_req, res) => {
    res.json({
      universities: BIHAR_UNIVERSITIES,
      curatedNotices: CURATED_NOTICES,
      sections: INSTITUTIONAL_SECTIONS,
      colleges: COLLEGES_HIGHLIGHTS,
      guides: STUDENT_GUIDES,
      faqs: STUDENT_FAQS,
      rtiOffices: RTI_OFFICES,
      policies: POLICY_PAGES,
    });
  });

  // Public Notices via Firestore REST API (supplements real-time SDK)
  app.get('/api/notices/live', async (_req, res) => {
    if (!firebaseConfig.projectId || !firebaseConfig.firestoreDatabaseId) {
      res.json({ notices: [], source: 'unconfigured' });
      return;
    }
    const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      firebaseConfig.projectId
    )}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/notices?pageSize=25`;

    try {
      const response = await fetch(baseUrl);
      if (!response.ok) {
        res.status(response.status).json({
          notices: [],
          source: 'firestore-rest',
          message: 'Unable to fetch Firestore notices.',
        });
        return;
      }
      const data = (await response.json()) as { documents?: FirestoreRestDoc[] };
      const notices = (data.documents || []).map(mapRestNotice);
      res.json({ notices, source: 'firestore-rest' });
    } catch {
      res.status(502).json({
        notices: [],
        source: 'firestore-rest',
        message: 'Failed to connect to Firestore service.',
      });
    }
  });

  // Percentage Calculator Endpoint
  app.post('/api/tools/percentage', (req, res) => {
    const marks = Number(req.body?.marks);
    const total = Number(req.body?.total);

    if (!Number.isFinite(marks) || !Number.isFinite(total) || total <= 0 || marks < 0 || marks > total) {
      res.status(400).json({ error: 'कृपया प्राप्त अंक और कुल अंक सही भरें (0 <= प्राप्त अंक <= कुल अंक)।' });
      return;
    }

    const percentage = Number(((marks / total) * 100).toFixed(2));
    let division = 'Pass / Third Division';
    if (percentage >= 75) division = 'Distinction (First Division)';
    else if (percentage >= 60) division = 'First Division';
    else if (percentage >= 45) division = 'Second Division';
    else if (percentage < 33) division = 'Below Qualifying Threshold';

    res.json({
      marks,
      total,
      percentage,
      formatted: `${percentage.toFixed(2)}%`,
      division,
    });
  });

  // Age Calculator Endpoint
  app.post('/api/tools/age', (req, res) => {
    const dobRaw = typeof req.body?.dob === 'string' ? req.body.dob : '';
    const refRaw = typeof req.body?.asOfDate === 'string' && req.body.asOfDate ? req.body.asOfDate : '';

    const dob = new Date(dobRaw);
    const ref = refRaw ? new Date(refRaw) : new Date();

    if (Number.isNaN(dob.getTime()) || Number.isNaN(ref.getTime()) || dob > ref) {
      res.status(400).json({ error: 'कृपया मान्य जन्मतिथि और संदर्भ तिथि चुनें।' });
      return;
    }

    let years = ref.getFullYear() - dob.getFullYear();
    let months = ref.getMonth() - dob.getMonth();
    let days = ref.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthLastDay = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      days += prevMonthLastDay;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    res.json({
      years,
      months,
      days,
      formatted: `${years} वर्ष, ${months} माह, ${days} दिन`,
    });
  });

  // RTI Draft Generator Endpoint
  app.post('/api/rti/generate', (req, res) => {
    const applicantName = typeof req.body?.applicantName === 'string' ? req.body.applicantName.trim().slice(0, 120) : '';
    const address = typeof req.body?.address === 'string' ? req.body.address.trim().slice(0, 300) : '';
    const office = typeof req.body?.office === 'string' ? req.body.office.trim().slice(0, 180) : '';
    const questions = typeof req.body?.questions === 'string' ? req.body.questions.trim().slice(0, 1500) : '';

    if (applicantName.length < 2 || address.length < 2 || office.length < 2 || questions.length < 3) {
      res.status(400).json({
        error: 'कृपया आवेदक का नाम, डाक पता, कार्यालय और कम से कम एक स्पष्ट प्रश्न लिखें।',
      });
      return;
    }

    const draftText = generateRtiDraftText({
      applicantName,
      address,
      office,
      questions,
    }).slice(0, 3500);

    res.json({
      applicantName,
      address,
      office,
      questions,
      draftText,
    });
  });

  // Authenticated Feedback Submission Proxy (forwards user Bearer token to Firestore REST)
  app.post('/api/feedback', async (req, res) => {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authentication required to submit feedback.' });
      return;
    }
    if (!firebaseConfig.projectId || !firebaseConfig.firestoreDatabaseId) {
      res.status(503).json({ error: 'Database is not configured.' });
      return;
    }

    const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
    const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 120) : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().slice(0, 160) : '';
    const issueType = typeof req.body?.issueType === 'string' ? req.body.issueType.trim() : 'Other';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1500) : '';

    const validIssueTypes = [
      'Broken Link',
      'Incorrect Information',
      'Feature Suggestion',
      'Academic Query',
      'Other',
    ];

    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(userId) || name.length < 1 || message.length < 5 || !validIssueTypes.includes(issueType)) {
      res.status(400).json({ error: 'कृपया सभी आवश्यक फ़ील्ड सही से भरें (संदेश कम से कम 5 अक्षरों का हो)।' });
      return;
    }

    const commitUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      firebaseConfig.projectId
    )}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents:commit`;

    const ticketId = `ticket_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const docPath = `projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents/feedback/${ticketId}`;

    try {
      const response = await fetch(commitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authHeader,
        },
        body: JSON.stringify({
          writes: [
            {
              update: {
                name: docPath,
                fields: {
                  userId: { stringValue: userId },
                  name: { stringValue: name },
                  email: { stringValue: email },
                  issueType: { stringValue: issueType },
                  message: { stringValue: message },
                  status: { stringValue: 'Open' },
                },
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
              currentDocument: { exists: false },
            },
          ],
        }),
      });

      if (!response.ok) {
        const errPayload = await response.text();
        res.status(response.status).json({ error: 'Unable to save feedback ticket.', details: errPayload });
        return;
      }

      res.status(201).json({ id: ticketId, status: 'Open' });
    } catch {
      res.status(502).json({ error: 'Database connection error while submitting feedback.' });
    }
  });

  // Mount Vite middleware in development, or serve built dist in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mithilanetwork server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Mithilanetwork server:', err);
  process.exit(1);
});
