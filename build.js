// Turns skills/*/SKILL.md into the website in _site/. Run: npm install && npm run build
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';

const URL_ = 'https://yogeshwar-cm.github.io/skills/', REPO = 'https://github.com/Yogeshwar-CM/skills', GAME = 'https://yogeshwar-cm.github.io/moonfang-dojo/';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fail = (m) => { console.error('ERROR ' + m); process.exitCode = 1; };

function read(dir) {
  const raw = fs.readFileSync(path.join('skills', dir, 'SKILL.md'), 'utf8'), m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { fail(dir + ': no header between --- lines'); return null; }
  const meta = {};
  for (const l of m[1].split('\n')) { const k = l.match(/^\s*([a-z]+):\s*(.*)$/); if (k && k[2]) meta[k[1]] = k[2]; }
  for (const k of ['name', 'description', 'title', 'line']) if (!meta[k]) fail(dir + ': "' + k + '" is missing');
  if (meta.name !== dir) fail(dir + ': name must be the same as the folder');
  return { dir, raw, body: m[2].trim(), order: Number(meta.order || 99), ...meta };
}

const box = (code, label) => `<div class="prompt"><div class="bar"><span>${label}</span><button class="copy" type="button">Copy</button></div><pre tabindex="0">${esc(code).replace(/\[[^\]\n]+\]/g, '<mark>$&</mark>')}</pre></div>`;
function render(md) {
  const toc = [];
  const mk = new Marked({ gfm: true, renderer: {
    heading({ tokens, depth }) { const t = this.parser.parseInline(tokens), id = slug(t); if (depth === 2) toc.push([id, t]); return `<h${depth} id="${id}">${t}</h${depth}>`; },
    code({ text, lang }) { return box(text, lang === 'prompt' ? 'Prompt' : lang || 'Code'); },
    table(tok) { const row = (r, t) => '<tr>' + r.map((c) => `<${t}>${this.parser.parseInline(c.tokens)}</${t}>`).join('') + '</tr>'; return `<div class="table" tabindex="0"><table><thead>${row(tok.header, 'th')}</thead><tbody>${tok.rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>`; }
  } });
  return { html: mk.parse(md), toc };
}

const page = ({ title, desc, up, body, cls, url }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${URL_}img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23ffcb1f'/%3E%3Cpath d='M6 7h20v5H12v3h14v12H6v-5h14v-3H6z' fill='%23141210'/%3E%3C/svg%3E">
<link rel="preload" href="${up}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="${up || './'}">Skills</a><nav><a href="${up}game-playbook/">Playbook</a><a href="${up}#skills">All skills</a><a href="${REPO}">GitHub</a></nav></header>
<main id="main">
${body}
</main>
<footer><p>Free to use and change. Made while building <a href="${GAME}">Moonfang Dojo</a>, which you can play in the browser.</p><p><a href="${REPO}">Star or copy it on GitHub</a></p></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script src="${up}stats.js"></script>
<script src="${up}site.js"></script>
</body>
</html>
`;

const all = fs.readdirSync('skills').filter((d) => fs.existsSync(path.join('skills', d, 'SKILL.md'))).map(read).filter(Boolean).sort((a, b) => a.order - b.order);
fs.rmSync('_site', { recursive: true, force: true });
fs.cpSync('site', '_site', { recursive: true });
fs.writeFileSync('_site/.nojekyll', '');

for (const s of all) {
  const { html, toc } = render(s.body), out = path.join('_site', s.dir), next = all[(all.indexOf(s) + 1) % all.length];
  for (const m of s.body.matchAll(/\]\(\.\.\/([a-z0-9-]+)\/\)/g)) if (!all.some((x) => x.dir === m[1])) fail(`${s.dir}: link to missing skill ${m[1]}`);
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'SKILL.md'), s.raw);
  fs.writeFileSync(path.join(out, 'index.html'), page({ title: s.title, desc: s.line, up: '../', cls: 'doc', url: URL_ + s.dir + '/', body: `
<div class="band"><div class="wrap"><h1>${esc(s.title)}</h1><p class="lead">${esc(s.line)}</p><div class="acts"><button class="btn copyfile" type="button" data-src="SKILL.md">Copy the whole skill</button><a class="link" href="${REPO}/blob/main/skills/${s.dir}/SKILL.md">Open the file on GitHub</a></div></div></div>
<div class="wrap cols"><nav class="toc" aria-label="On this page"><ul>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav><article>${html}<p class="next">Next: <a href="../${next.dir}/">${esc(next.title)}</a></p></article></div>` }));
}

const pb = all.find((s) => s.dir === 'game-playbook'), short = pb.body.match(/## The short version[\s\S]*?```prompt\n([\s\S]*?)```/)[1].trim();
const steps = [...pb.body.matchAll(/^## (\d+)\. (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)].map((m) => ({ n: m[1], t: m[2], prompt: (m[3].match(/```prompt\n([\s\S]*?)```/) || [])[1], done: (m[3].match(/\*\*Done when:\*\* (.+)/) || [])[1] }));
if (steps.length !== 10 || steps.some((s) => !s.prompt || !s.done)) fail('game-playbook: every numbered step needs a prompt and a "Done when" line');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
fs.writeFileSync('_site/index.html', page({ title: 'Skills: prompts for AI builds that do not all look the same', desc: 'A ten step playbook and copy-ready prompts for building games with AI, from the idea to a public link.', up: '', cls: 'home', url: URL_, body: `
<section class="hero"><div class="wrap"><h1>Your AI games all look the same. Mine did too.</h1><p class="lead">This is what I learned taking one fighting game from the first picture to the second, cleaned up into prompts. Some I used. Some I wish I had used on day one.</p><div class="acts"><button class="btn copythis" type="button" data-id="short">Copy the one big prompt</button><a class="link" href="game-playbook/">Read all ten steps</a></div><textarea id="short" hidden readonly>${esc(short)}</textarea></div>
<figure class="ba" style="--x:50%"><img src="img/v3.jpg" width="1600" height="900" alt="Latest version: a detailed 3D red panda and rhino fighting on a rainy rooftop at night"><img class="old" src="img/v1.jpg" width="1600" height="900" alt="First version: the same two fighters as flat cartoon shapes in front of a simple purple city"><span class="tag l">First version</span><span class="tag r">Latest version</span><i class="line" aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="Drag to compare the first and latest version"></figure>
<p class="cap wrap">Two closer views from Moonfang Dojo, same fighters, same rooftop. The first version went up on 24 December 2026, the latest about 17 hours later. <a href="${GAME}">Play it in your browser</a>.</p></section>
<section class="wrap steps" id="steps"><div class="head"><h2>The ten steps</h2><p>Do them in order. Each one has a prompt to copy and a check to pass before you go on.</p></div><ol>${steps.map((s) => `<li><span class="num" aria-hidden="true">${s.n}</span><div><h3><a href="game-playbook/#${slug(s.n + '. ' + s.t)}">${esc(s.t)}</a></h3><p>${esc(cap(s.done).replace(/`/g, ''))}</p></div><button class="copythis small" type="button" data-id="p${s.n}" aria-label="Copy the prompt for step ${s.n}">Copy prompt</button><textarea id="p${s.n}" hidden readonly>${esc(s.prompt.trim())}</textarea></li>`).join('')}</ol></section>
<section class="list" id="skills"><div class="wrap"><div class="head"><h2>All skills</h2><p>One file each. Paste it into any AI chat, or install it so your coding agent picks it up by itself.</p></div><ul>${all.map((s) => `<li><a href="${s.dir}/"><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p></a><button class="copyfile small" type="button" data-src="${s.dir}/SKILL.md" aria-label="Copy ${esc(s.title)}">Copy</button></li>`).join('')}</ul></div></section>
<section class="wrap install"><div class="head"><h2>Install them</h2><p>Works with Claude Code, Codex, Cursor and other agents that read skill files. You need Node.js.</p></div>${box('npx skills add Yogeshwar-CM/skills', 'Terminal')}<p>No terminal? Open a skill, press copy, and paste it as your first message.</p></section>` }));
console.log(process.exitCode ? 'FAILED' : `built ${all.length} skills, ${steps.length} steps`);
