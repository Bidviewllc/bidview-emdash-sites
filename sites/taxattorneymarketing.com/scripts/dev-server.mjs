// Local preview & staging server backed by Node 22 built-in SQLite (matching D1 schema).
// Serves public/ assets and executes src/worker.mjs so preview behavior matches Cloudflare Workers.

import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

import worker from '../src/worker.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const MIGRATIONS_DIR = path.join(ROOT, 'migrations');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

export function createFakeNotificationSender({ behavior } = {}) {
  const acceptedByIdempotencyKey = new Map();
  const acceptedNotifications = [];
  let rawDispatchCalls = 0;

  const sendNotification = async (payload) => {
    rawDispatchCalls += 1;

    // Provider-side Idempotency-Key replay check (mirrors Resend's 24h Idempotency-Key cache)
    if (acceptedByIdempotencyKey.has(payload.idempotencyKey)) {
      return {
        accepted: true,
        replayed: true,
        receiptId: acceptedByIdempotencyKey.get(payload.idempotencyKey),
      };
    }

    if (typeof behavior === 'function') {
      const custom = await behavior({
        payload,
        callNumber: rawDispatchCalls,
        recordAccepted(receiptId = `fake_msg_${acceptedNotifications.length + 1}`) {
          acceptedByIdempotencyKey.set(payload.idempotencyKey, receiptId);
          acceptedNotifications.push({ ...payload, receiptId });
          return receiptId;
        },
      });
      return custom;
    }

    const receiptId = `staging_sink_${payload.submissionId.slice(0, 8)}`;
    acceptedByIdempotencyKey.set(payload.idempotencyKey, receiptId);
    acceptedNotifications.push({ ...payload, receiptId });
    return { accepted: true, receiptId };
  };

  sendNotification.supportsIdempotencyKey = true;

  const checkDeliveryStatus = async ({ idempotencyKey }) => {
    if (acceptedByIdempotencyKey.has(idempotencyKey)) {
      return { status: 'accepted', receiptId: acceptedByIdempotencyKey.get(idempotencyKey) };
    }
    return { status: 'not_found' };
  };

  return {
    sendNotification,
    checkDeliveryStatus,
    acceptedNotifications,
    acceptedByIdempotencyKey,
    get rawDispatchCalls() {
      return rawDispatchCalls;
    },
  };
}

export async function createLocalWorkerEnv({
  dbPath = ':memory:',
  rateLimitPerMin = 5,
  senderBehavior,
  sendLeaseMs = 15_000,
  ambiguousCooldownMs = 3_000,
} = {}) {
  const sqlite = new DatabaseSync(dbPath);
  const migrationFiles = (await fs.readdir(MIGRATIONS_DIR))
    .filter((f) => f.endsWith('.sql'))
    .sort();
  for (const file of migrationFiles) {
    const schemaSql = await fs.readFile(path.join(MIGRATIONS_DIR, file), 'utf8');
    sqlite.exec(schemaSql);
  }

  const fakeSender = createFakeNotificationSender({ behavior: senderBehavior });
  const rateBuckets = new Map();

  const d1Adapter = {
    prepare(sql) {
      const stmt = sqlite.prepare(sql);
      return {
        bind(...params) {
          return {
            async first() {
              return stmt.get(...params) ?? null;
            },
            async all() {
              return { results: stmt.all(...params) };
            },
            async run() {
              const res = stmt.run(...params);
              return { success: true, meta: res };
            },
          };
        },
      };
    },
    _sqlite: sqlite,
  };

  const assetsAdapter = {
    async fetch(request) {
      const url = new URL(request.url);
      let relPath = decodeURIComponent(url.pathname);
      if (relPath.endsWith('/')) {
        relPath += 'index.html';
      } else if (!path.extname(relPath)) {
        // Mirror Cloudflare html_handling: auto-trailing-slash
        const candidateDirIndex = path.join(PUBLIC_DIR, relPath, 'index.html');
        try {
          await fs.access(candidateDirIndex);
          url.pathname = `${url.pathname}/`;
          return Response.redirect(url.toString(), 308);
        } catch {
          // Fall through to 404
        }
      }

      const fullPath = path.resolve(PUBLIC_DIR, `.${relPath}`);
      if (!fullPath.startsWith(PUBLIC_DIR)) {
        return new Response('Forbidden', { status: 403 });
      }

      try {
        const bytes = await fs.readFile(fullPath);
        const ext = path.extname(fullPath).toLowerCase();
        return new Response(bytes, {
          status: 200,
          headers: { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' },
        });
      } catch {
        const notFoundBytes = await fs.readFile(path.join(PUBLIC_DIR, '404.html'));
        return new Response(notFoundBytes, {
          status: 404,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      }
    },
  };

  const rateLimiter = {
    async limit({ key }) {
      const now = Date.now();
      const windowStart = now - 60_000;
      const hits = (rateBuckets.get(key) || []).filter((t) => t > windowStart);
      if (hits.length >= rateLimitPerMin) {
        rateBuckets.set(key, hits);
        return { success: false };
      }
      hits.push(now);
      rateBuckets.set(key, hits);
      return { success: true };
    },
  };

  return {
    CANONICAL_HOST: 'taxattorneymarketing.com',
    ENVIRONMENT: 'staging',
    CONTACT_DELIVERY_MODE: 'staging_sink',
    CONTACT_FROM_EMAIL: 'Tax Attorney Marketing by Bidview <contact@bidviewmedia.com>',
    CONTACT_RECIPIENT_EMAIL: 'cameron@bidviewmarketing.com',
    CONTACT_SEND_LEASE_MS: sendLeaseMs,
    CONTACT_AMBIGUOUS_COOLDOWN_MS: ambiguousCooldownMs,
    DB: d1Adapter,
    ASSETS: assetsAdapter,
    CONTACT_RATE_LIMIT: rateLimiter,
    SEND_NOTIFICATION: fakeSender.sendNotification,
    CHECK_DELIVERY_STATUS: fakeSender.checkDeliveryStatus,
    _fakeSender: fakeSender,
    _stagingSinkDeliveries: fakeSender.acceptedNotifications,
  };
}

export async function startPreviewServer({ port = 4388, host = '127.0.0.1' } = {}) {
  const env = await createLocalWorkerEnv();

  const server = http.createServer(async (req, res) => {
    try {
      const origin = `http://${req.headers.host || `${host}:${port}`}`;
      const fullUrl = new URL(req.url || '/', origin).toString();
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const bodyBuffer = Buffer.concat(chunks);

      const webReq = new Request(fullUrl, {
        method: req.method,
        headers: req.headers,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : bodyBuffer,
      });

      const webRes = await worker.fetch(webReq, env);
      res.statusCode = webRes.status;
      webRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      const arrayBuf = await webRes.arrayBuffer();
      res.end(Buffer.from(arrayBuf));
    } catch (err) {
      res.statusCode = 500;
      res.end('Internal Preview Server Error');
      console.error(err);
    }
  });

  await new Promise((resolve) => server.listen(port, host, resolve));
  return { server, env, url: `http://${host}:${port}` };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4388);
  startPreviewServer({ port }).then(({ url }) => {
    console.log(`Tax Attorney Marketing staging preview running at ${url}`);
  });
}
