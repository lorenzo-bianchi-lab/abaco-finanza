#!/usr/bin/env node
/**
 * Checks that every cited source URL answers (HTTP 2xx/3xx) and belongs to an
 * allowed institutional domain (see docs/STYLE_GUIDE.md).
 * Usage: node scripts/check-sources.mjs [slug ...]   (with slugs, checks only those articles)
 */
import { readContentFiles } from './lib/content-files.mjs';

export const ALLOWED_DOMAINS = [
  'bancaditalia.it', 'consob.it', 'ecb.europa.eu', 'europa.eu', 'agenziaentrate.gov.it',
  'istat.it', 'ec.europa.eu', 'borsaitaliana.it', 'oecd.org', 'sec.gov', 'investor.gov',
  'covip.it', 'mef.gov.it', 'dt.mef.gov.it', 'gazzettaufficiale.it', 'normattiva.it',
  'esma.europa.eu', 'eba.europa.eu', 'eiopa.europa.eu', 'bis.org', 'imf.org',
  'quellocheconta.gov.it', 'economiapertutti.bancaditalia.it', 'inps.it', 'ivass.it',
  'ifrs.org', 'fondazioneoic.eu', 'eur-lex.europa.eu', 'arbitrobancariofinanziario.it',
  'acf.consob.it', 'fitd.it', 'europarl.europa.eu', 'federalreserve.gov', 'worldbank.org',
  'finra.org', 'treasury.gov', 'bls.gov', 'bea.gov', 'consumerfinance.gov', 'lavoro.gov.it', 'oecd-ilibrary.org',
  // Added in Phase 1: official bodies, standard setters and primary documents.
  'irs.gov', 'nber.org', 'cepr.org', 'euronext.com', 'bitcoin.org', 'iso.org', 'swift.com',
  'europeanpaymentscouncil.eu', 'finanze.gov.it', 'senato.it', 'camera.it', 'fsb.org', 'iosco.org',
  // Added in Phase 2: benchmark administrator (Euribor).
  'emmi-benchmarks.eu',
];

const allowed = (u) => {
  const host = new URL(u).hostname.replace(/^www\./, '');
  return ALLOWED_DOMAINS.some((d) => host === d || host.endsWith('.' + d));
};

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const files = readContentFiles().filter((f) => !only.length || only.includes(f.slug));
let bad = 0;
for (const f of files) {
  for (const s of f.data.sources ?? []) {
    let status = 'ERR';
    try {
      const res = await fetch(s.url, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link-check; Abacists)' }, signal: AbortSignal.timeout(20000) });
      status = String(res.status);
    } catch (e) {
      status = `ERR ${e.cause?.code ?? e.name}`;
    }
    const domainOk = allowed(s.url);
    // 401/403: many institutional sites block automated clients; 429: temporary rate
    // limit (e.g. after many requests to the same domain). Verify these manually.
    const botBlocked = /^(40[13]|429)$/.test(status);
    const ok = (/^[23]/.test(status) || botBlocked) && domainOk;
    if (!ok) bad++;
    const mark = !ok ? '✗' : botBlocked ? '⚠' : '✓';
    console.log(`${mark} [${status}]${botBlocked ? (status === '429' ? ' [rate limited: verify manually]' : ' [bot protection: verify manually]') : ''}${domainOk ? '' : ' [DOMAIN NOT ALLOWED]'} ${f.slug} → ${s.url}`);
  }
}
console.log(`\n${bad} sources to check.`);
if (bad) process.exitCode = 1;
