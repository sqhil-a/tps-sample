import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
const dist = resolve('dist');
const errors = [];
const htmlFiles = [];
async function walk(directory) {
  for (const name of await readdir(directory)) {
    const file = resolve(directory, name);
    if ((await stat(file)).isDirectory()) await walk(file);
    else if (extname(file) === '.html') htmlFiles.push(file);
  }
}
await walk(dist);
async function exists(path) { try { return await stat(path); } catch { return null; } }
for (const file of htmlFiles) {
  const source = await readFile(file, 'utf8');
  const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${file}: duplicate IDs`);
  if ((source.match(/<h1\b/g)||[]).length !== 1) errors.push(`${file}: needs exactly one h1`);
  if (!source.includes('lang="en"') || !source.includes('name="viewport"')) errors.push(`${file}: missing page metadata`);
  if (/IDENTITY_|Tweak|href="#"|javascript:/i.test(source)) errors.push(`${file}: placeholder or preview-only code`);
  for (const image of source.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]*"/.test(image[0])) errors.push(`${file}: image missing alt`);
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [pathname,hash] = url.split('#');
    let target = pathname ? resolve(pathname.startsWith('/') ? dist : dirname(file), '.' + (pathname.startsWith('/') ? pathname : '/' + pathname)) : file;
    const info = await exists(target);
    if (info?.isDirectory()) target = resolve(target, 'index.html');
    if (!await exists(target)) { errors.push(`${file}: missing local target ${url}`); continue; }
    if (hash) {
      const targetSource = await readFile(target,'utf8');
      if (!targetSource.includes(`id="${hash}"`)) errors.push(`${file}: missing anchor ${url}`);
    }
  }
}
for (const cssFile of ['fonts.css','site.css','motion.css']) {
  const source = await readFile(resolve(dist,cssFile),'utf8');
  let balance = 0;
  for (const char of source) { if (char === '{') balance++; if (char === '}') balance--; }
  if (balance !== 0) errors.push(`${cssFile}: unbalanced braces`);
  for (const match of source.matchAll(/url\(([^)]+)\)/g)) {
    const url = match[1].replace(/['"]/g,'');
    if (/^(data:|https?:)/.test(url)) continue;
    if (!await exists(resolve(dist,url))) errors.push(`${cssFile}: missing resource ${url}`);
  }
}
const home = await readFile(resolve(dist,'index.html'),'utf8');
const programs = await readFile(resolve(dist,'programs/index.html'),'utf8');
const about = await readFile(resolve(dist,'about/index.html'),'utf8');
if (!about.includes('id="rv-impact"') || home.includes('id="rv-impact"')) errors.push('Impact metrics must be on About us');
for (const [label, page] of [['Homepage', home], ['Programs page', programs]]) {
  const programSection = page.split('data-program-explorer')[1]?.split('</section>')[0] || '';
  if (!programSection) errors.push(`${label}: program explorer is missing`);
  if (programSection.includes('<img')) errors.push('Program panels must not contain photos');
  if ((programSection.match(/data-program="/g)||[]).length !== 4 || (programSection.match(/class="program-feature"/g)||[]).length !== 4) errors.push(`${label}: program explorer needs four selectors and four corresponding features`);
}
if ((home.match(/src="\/assets\/partners\//g)||[]).length !== 18) errors.push('All 18 original partner logos must be present');
if (!(home.indexOf('id="partners-title"') < home.indexOf('id="rv-programs"'))) errors.push('Partners section order is incorrect');
const { spawnSync } = await import('node:child_process');
for (const script of ['site.js','motion.js']) {
  const syntax = spawnSync(process.execPath,['--check',resolve(dist,script)],{encoding:'utf8'});
  if (syntax.status !== 0) errors.push(syntax.stderr);
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Verified ${htmlFiles.length} pages: local links, anchors, assets, page metadata, program panels, partner logos, and JavaScript syntax.`);
