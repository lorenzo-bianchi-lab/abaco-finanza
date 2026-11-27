#!/usr/bin/env node
/**
 * Controlla che gli URL citati nelle fonti rispondano (HTTP 2xx/3xx) e che
 * appartengano a domini istituzionali ammessi (vedi docs/STYLE_GUIDE.md).
 * Uso: node scripts/check-sources.mjs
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
];

const allowed = (u) => {
  const host = new URL(u).hostname.replace(/^www\./, '');
  return ALLOWED_DOMAINS.some((d) => host === d || host.endsWith('.' + d));
};

const files = readContentFiles();
let bad = 0;
for (const f of files) {
  for (const s of f.data.sources ?? []) {
    let status = 'ERR';
    try {
      const res = await fetch(s.url, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link-check; Abaco)' }, signal: AbortSignal.timeout(20000) });
      status = String(res.status);
    } catch (e) {
      status = `ERR ${e.cause?.code ?? e.name}`;
    }
    const domainOk = allowed(s.url);
    // 401/403: molti siti istituzionali bloccano i client automatici; va verificato a mano.
    const botBlocked = /^40[13]$/.test(status);
    const ok = (/^[23]/.test(status) || botBlocked) && domainOk;
    if (!ok) bad++;
    const mark = !ok ? '✗' : botBlocked ? '⚠' : '✓';
    console.log(`${mark} [${status}]${botBlocked ? ' [anti-bot: verificare manualmente]' : ''}${domainOk ? '' : ' [DOMINIO NON AMMESSO]'} ${f.slug} → ${s.url}`);
  }
}
console.log(`\n${bad} fonti da controllare.`);
if (bad) process.exitCode = 1;
