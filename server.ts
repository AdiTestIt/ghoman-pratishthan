import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const STORE_PATH = '/tmp/ghoman_pratishthan_donations.json';

interface DonationRecord {
  receiptId: string;
  verificationHash: string;
  createdAt: string;
  donorName: string;
  email: string;
  phone: string;
  pan: string;
  address: string;
  causeId: string;
  causeLabelEn: string;
  causeLabelMr: string;
  frequency: 'one_time' | 'monthly';
  amount: number;
  paymentMethod: 'upi' | 'neft' | 'card';
  transactionRef: string;
  taxExemptionSection: string;
}

function readStore(): DonationRecord[] {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(records: DonationRecord[]): void {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(records, null, 2), 'utf-8');
  } catch {
    // Non-fatal fallback in read-only environments
  }
}

const CAUSE_MAP: Record<string, { en: string; mr: string }> = {
  general: {
    en: 'General Corpus — Seva, Sanskar & Swavalamban',
    mr: 'सर्वसाधारण निधी — सेवा, संस्कार व स्वावलंबन',
  },
  kreedangan: {
    en: 'Project 1: Kreedangan — Child & Youth Value Education',
    mr: 'प्रकल्प १ : क्रीडांगण — बालविकास व युवा संस्कार',
  },
  sevarth: {
    en: 'Project 2: Sevarth Rugnalaya — Free Medical & Eye Camps',
    mr: 'प्रकल्प २ : सेवार्थ रुग्णालय — मोफत आरोग्य व नेत्रशिबिरे',
  },
  shivan: {
    en: 'Project 3: Mahila Shivan Prashikshan — Women Tailoring & Machine Kit',
    mr: 'प्रकल्प ३ : महिला शिवण प्रशिक्षण — कौशल्य विकास व शिलाई यंत्र',
  },
  swadhar: {
    en: 'Project 4 & 5: Swadhar Micro-Enterprise & Bachat Gat',
    mr: 'प्रकल्प ४ व ५ : स्वाधार महिला रोजगार व बचत गट',
  },
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', trust: 'E/9344' });
  });

  app.get('/api/donations/summary', (_req: Request, res: Response) => {
    const records = readStore();
    const totalAmount = records.reduce((sum, r) => sum + r.amount, 0);
    res.json({
      count: records.length,
      totalAmount,
    });
  });

  app.post('/api/donations', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const donorName = typeof body.donorName === 'string' ? body.donorName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const pan = typeof body.pan === 'string' ? body.pan.trim().toUpperCase() : '';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    const causeId = typeof body.causeId === 'string' && CAUSE_MAP[body.causeId] ? body.causeId : 'general';
    const frequency = body.frequency === 'monthly' ? 'monthly' : 'one_time';
    const paymentMethod =
      body.paymentMethod === 'neft' || body.paymentMethod === 'card' ? body.paymentMethod : 'upi';
    const amount = Number(body.amount);
    const rawRef = typeof body.transactionRef === 'string' ? body.transactionRef.trim() : '';

    if (donorName.length < 2) {
      res.status(400).json({ error: 'Donor full name is required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Valid email address is required for 80G receipt delivery.' });
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) {
      res.status(400).json({ error: 'Valid 10-digit mobile number is required.' });
      return;
    }
    if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
      res.status(400).json({ error: 'Invalid PAN format (expected e.g. ABCDE1234F).' });
      return;
    }
    if (!Number.isFinite(amount) || amount < 100 || amount > 10000000) {
      res.status(400).json({ error: 'Contribution amount must be between ₹100 and ₹1,00,00,000.' });
      return;
    }

    const now = new Date();
    const year = now.getFullYear();
    const randomCode = crypto.randomBytes(3).toString('hex').toUpperCase();
    const receiptId = `SGP-80G-${year}-${randomCode}`;
    const transactionRef =
      rawRef.length >= 4
        ? rawRef.toUpperCase()
        : `${paymentMethod.toUpperCase()}-${Date.now().toString().slice(-8)}`;

    const digestInput = `${receiptId}|${donorName}|${amount}|${pan}|${now.toISOString()}|ABITS7624M`;
    const verificationHash = crypto.createHash('sha256').update(digestInput).digest('hex').slice(0, 16).toUpperCase();

    const record: DonationRecord = {
      receiptId,
      verificationHash,
      createdAt: now.toISOString(),
      donorName,
      email,
      phone,
      pan: pan || 'NOT_PROVIDED',
      address: address || 'India',
      causeId,
      causeLabelEn: CAUSE_MAP[causeId].en,
      causeLabelMr: CAUSE_MAP[causeId].mr,
      frequency,
      amount: Math.round(amount),
      paymentMethod,
      transactionRef,
      taxExemptionSection: 'Section 80G(5)(vi) — Form 10AC (30/07/2025) & 12A (28/04/2025)',
    };

    const existing = readStore();
    existing.unshift(record);
    writeStore(existing.slice(0, 500));

    res.status(201).json({ receipt: record });
  });

  if (process.env.NODE_ENV !== 'production') {
    app.get('/__download-source.zip', (_req: Request, res: Response) => {
      const zipPath = '/tmp/ghoman-pratishthan-app.zip';
      if (!fs.existsSync(zipPath)) {
        try {
          execFileSync(
            'python3',
            [
              '-c',
              [
                'import os, zipfile',
                'out = "/tmp/ghoman-pratishthan-app.zip"',
                'include_top = {"index.html", "package.json", "tsconfig.json", "vite.config.ts", "metadata.json", ".env.example", "server.ts", ".gitignore"}',
                'include_dirs = {"src", "public"}',
                'with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:',
                '    for f in sorted(include_top):',
                '        if os.path.exists(f): zf.write(f, f)',
                '    for d in sorted(include_dirs):',
                '        for root, _, files in os.walk(d):',
                '            for fname in sorted(files):',
                '                p = os.path.join(root, fname)',
                '                zf.write(p, p)',
              ].join('\n'),
            ],
            { cwd: __dirname, stdio: 'ignore' }
          );
        } catch {
          res.status(500).send('Unable to package source archive.');
          return;
        }
      }
      if (!fs.existsSync(zipPath)) {
        res.status(404).send('Archive not found.');
        return;
      }
      res.download(zipPath, 'ghoman-pratishthan-app.zip');
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ghoman Pratishthan server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
