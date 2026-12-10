/**
 * Production migrate with Neon/Vercel env normalization and retries.
 *
 * Neon ↔ Vercel often injects Prisma Accelerate URLs (`prisma+postgres://`).
 * `prisma migrate deploy` only accepts `postgres://` / `postgresql://`.
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const dbRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function clean(value) {
  if (!value) return undefined;
  let next = value.trim();
  if (
    (next.startsWith('"') && next.endsWith('"')) ||
    (next.startsWith("'") && next.endsWith("'"))
  ) {
    next = next.slice(1, -1).trim();
  }
  return next || undefined;
}

function isPostgresUrl(value) {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'postgres:' || parsed.protocol === 'postgresql:';
  } catch {
    return false;
  }
}

function describeUrl(value) {
  try {
    const parsed = new URL(value);
    return `${parsed.protocol}//${parsed.hostname}${parsed.pathname}`;
  } catch {
    return '(unparseable)';
  }
}

function pickPostgresUrl(names) {
  for (const name of names) {
    const value = clean(process.env[name]);
    if (isPostgresUrl(value)) {
      return { name, value };
    }
  }
  return undefined;
}

const pooled = pickPostgresUrl([
  'POSTGRES_URL',
  'POSTGRES_PRISMA_URL',
  'DATABASE_URL',
  'POSTGRES_DATABASE_URL',
  'NEON_DATABASE_URL',
]);

const direct = pickPostgresUrl([
  'POSTGRES_URL_NON_POOLING',
  'DATABASE_URL_UNPOOLED',
  'DIRECT_URL',
  'POSTGRES_URL',
  'DATABASE_URL',
]);

if (!pooled || !direct) {
  const present = [
    'DATABASE_URL',
    'DIRECT_URL',
    'POSTGRES_URL',
    'POSTGRES_PRISMA_URL',
    'POSTGRES_URL_NON_POOLING',
    'DATABASE_URL_UNPOOLED',
  ]
    .filter((name) => Boolean(clean(process.env[name])))
    .map((name) => {
      const value = clean(process.env[name]);
      try {
        return `  ${name} → ${new URL(value).protocol}//…`;
      } catch {
        return `  ${name} → (not a URL)`;
      }
    });

  console.error(
    '[migrate-deploy] Need a real Postgres URL (`postgres://` or `postgresql://`).\n' +
      'Prisma Accelerate (`prisma+postgres://` / `prisma://`) cannot run migrations.\n' +
      'In Vercel, set:\n' +
      '  DATABASE_URL = Neon **Pooled** connection (postgres://…-pooler…)\n' +
      '  DIRECT_URL   = Neon **Direct** connection (postgres://… no -pooler)\n' +
      'Or keep the Neon integration vars POSTGRES_URL + POSTGRES_URL_NON_POOLING.\n' +
      (present.length ? `Found:\n${present.join('\n')}` : 'No database env vars were found.'),
  );
  process.exit(1);
}

process.env.DATABASE_URL = pooled.value;
process.env.DIRECT_URL = direct.value;

console.log(
  `[migrate-deploy] Using ${pooled.name} as DATABASE_URL (${describeUrl(pooled.value)})`,
);
console.log(`[migrate-deploy] Using ${direct.name} as DIRECT_URL (${describeUrl(direct.value)})`);

const maxAttempts = 5;

for (let attempt = 1; attempt <= maxAttempts; attempt++) {
  console.log(`[migrate-deploy] prisma migrate deploy — attempt ${attempt}/${maxAttempts}`);

  const result = spawnSync('npx', ['prisma', 'migrate', 'deploy'], {
    stdio: 'inherit',
    env: process.env,
    cwd: dbRoot,
  });

  if (result.status === 0) {
    console.log('[migrate-deploy] Migrations applied successfully.');
    process.exit(0);
  }

  if (attempt < maxAttempts) {
    const delayMs = attempt * 4000;
    console.warn(
      `[migrate-deploy] Migrate failed. Retrying in ${delayMs / 1000}s (Neon may be waking)…`,
    );
    await sleep(delayMs);
  }
}

console.error(
  '[migrate-deploy] All attempts failed. Confirm Vercel env vars are Neon postgres:// URLs, then redeploy.',
);
process.exit(1);
