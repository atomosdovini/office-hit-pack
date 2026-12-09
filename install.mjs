#!/usr/bin/env node
// Instala (ou remove) o pack "Hit & Clean" num checkout do Agentic Office / Habblaud.
// Uso: node install.mjs <pasta-do-agentic-office> [--matador Nome] [--limpador Nome] [--check] [--uninstall]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const patch = join(here, 'patches', 'hit-scene.patch');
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
  if (existsSync(marker)) { const m = JSON.parse(readFileSync(marker, 'utf8')); rename(m, { matador: 'Dwight', limpador: 'Creed' }); }
  try { git('apply', '-R', patch); } catch (e) { die(`Não consegui reverter limpo:\n${e.stderr ?? e.message}\nO código foi alterado depois da instalação? Use "git checkout" nos arquivos do pack.`); }
  rmSync(marker, { force: true });
  say('✔ Pack removido. Rode "npm run build" e reinicie o servidor.');
  process.exit(0);
}

if (existsSync(hitFile)) die('O pack já parece instalado (hit.ts existe). Use --uninstall antes de reinstalar.');
try { git('apply', '--check', patch); }
catch (e) {
  die(`O patch não aplica limpo nesta versão.\n${e.stderr ?? e.message}\nO pack foi feito sobre o Agentic Office v1.0.3 (commit 0ebe5d6). Atualize seu fork ou abra uma issue com a versão que você usa.`);
}
if (flag('--check')) { say('✔ O patch aplica limpo. Nada foi alterado (--check).'); process.exit(0); }

git('apply', patch);
const names = { matador: opt('--matador', 'Dwight'), limpador: opt('--limpador', 'Creed') };
if (names.matador !== 'Dwight' || names.limpador !== 'Creed') {
  rename({ matador: 'Dwight', limpador: 'Creed' }, names);
  writeFileSync(marker, JSON.stringify(names));
}
say(`✔ Pack instalado. Matador: ${names.matador} · Limpador: ${names.limpador}`);
say('\nPróximos passos:\n  1. cd ' + target + ' && npm run build\n  2. reinicie o servidor (npm start)\n  3. recarregue a aba com Ctrl+Shift+R\n  4. abra o terminal de um agente e clique em Encerrar');
