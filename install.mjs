#!/usr/bin/env node
// Instala (ou remove) o pack "Hit & Clean" num checkout do Agentic Office / Habblaud.
// Uso: node install.mjs <pasta-do-agentic-office> [--matador Nome] [--limpador Nome] [--check] [--uninstall]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const PATCHES = { 'agentic-office-1.0.3': 'Agentic Office v1.0.3', 'habblaud-1.0.7': 'Habblaud v1.0.7' };
const patchOf = (k) => join(here, 'patches', `${k}.patch`);
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const target = resolve(args.find((a, i) => !a.startsWith('--') && !['--matador', '--limpador'].includes(args[i - 1])) ?? '');
const say = (m) => console.log(m);
const die = (m) => { console.error(`\n✖ ${m}\n`); process.exit(1); };
const git = (...a) => execFileSync('git', ['-C', target, ...a], { stdio: 'pipe' }).toString();

if (!args.length || flag('--help')) die('Uso: node install.mjs <pasta-do-agentic-office> [--matador Nome] [--limpador Nome] [--check] [--uninstall]');
const simFile = join(target, 'client/src/world/sim/sim.ts');
if (!existsSync(simFile) || !existsSync(join(target, 'package.json'))) die(`"${target}" não parece um checkout do Agentic Office / Habblaud (faltou client/src/world/sim/sim.ts).`);
try { git('rev-parse', '--git-dir'); } catch { die('A pasta precisa ser um repositório git (o patch é aplicado com git apply).'); }

const hitFile = join(target, 'client/src/world/sim/hit.ts');
const marker = join(target, '.hit-pack.json');
const rename = (from, to) => {
  const src = readFileSync(hitFile, 'utf8');
  writeFileSync(hitFile, src.replaceAll(`'${from.matador}'`, `'${to.matador}'`).replaceAll(`'${from.limpador}'`, `'${to.limpador}'`));
};

if (flag('--uninstall')) {
  if (!existsSync(hitFile)) die('O pack não está instalado (client/src/world/sim/hit.ts não existe).');
  if (existsSync(marker)) { const m = JSON.parse(readFileSync(marker, 'utf8')); if (m.matador) rename(m, { matador: 'Dwight', limpador: 'Creed' }); }
  const used = existsSync(marker) ? JSON.parse(readFileSync(marker, 'utf8')).patch : null;
  if (!used) die('Não sei qual patch foi usado (falta .hit-pack.json). Reverta com git checkout.');
  try { git('apply', '-R', patchOf(used)); } catch (e) { die(`Não consegui reverter limpo:\n${e.stderr ?? e.message}\nO código foi alterado depois da instalação? Use "git checkout" nos arquivos do pack.`); }
  rmSync(marker, { force: true });
  say('✔ Pack removido. Rode "npm run build" e reinicie o servidor.');
  process.exit(0);
}

if (existsSync(hitFile)) die('O pack já parece instalado (hit.ts existe). Use --uninstall antes de reinstalar.');
const fits = Object.keys(PATCHES).filter((k) => { try { git('apply', '--check', patchOf(k)); return true; } catch { return false; } });
if (!fits.length) die(`Nenhum patch aplica limpo nesta versão. Versões suportadas: ${Object.values(PATCHES).join(', ')}.\nAbra uma issue com a versão que você usa.`);
const chosen = fits[0];
if (flag('--check')) { say(`✔ O patch "${PATCHES[chosen]}" aplica limpo. Nada foi alterado (--check).`); process.exit(0); }

git('apply', patchOf(chosen));
const names = { matador: opt('--matador', 'Dwight'), limpador: opt('--limpador', 'Creed') };
if (names.matador !== 'Dwight' || names.limpador !== 'Creed') rename({ matador: 'Dwight', limpador: 'Creed' }, names);
writeFileSync(marker, JSON.stringify({ patch: chosen, ...names }));
say(`✔ Pack instalado. Matador: ${names.matador} · Limpador: ${names.limpador}`);
say('\nPróximos passos:\n  1. cd ' + target + ' && npm run build\n  2. reinicie o servidor (npm start)\n  3. recarregue a aba com Ctrl+Shift+R\n  4. abra o terminal de um agente e clique em Encerrar');
