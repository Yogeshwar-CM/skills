const toast = document.querySelector('.toast');
let timer;
const say = (t) => { toast.textContent = t; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 1900); };
function oldCopy(text) {
  const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
  const ok = document.execCommand('copy'); a.remove(); return ok;
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); say('Copied'); }
  catch { say(oldCopy(text) ? 'Copied' : 'Copy is blocked here. Select the text by hand.'); }
}
// files are fetched early, so the click itself can copy at once
const files = new Map();
const load = (src) => { if (!files.has(src)) files.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).catch(() => { files.delete(src); return null; })); return files.get(src); };
document.querySelectorAll('.copyfile').forEach((b) => ['pointerenter', 'focus', 'touchstart'].forEach((e) => b.addEventListener(e, () => load(b.dataset.src), { passive: true })));
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (window.stat && /\bcopy/.test(b.className)) window.stat('skills: copy on ' + (location.pathname.split('/')[2] || 'home'));
  if (b.classList.contains('copy')) copy(b.closest('.prompt').querySelector('pre').textContent);
  else if (b.classList.contains('copythis')) copy(document.getElementById(b.dataset.id).value);
  else if (b.classList.contains('copyfile')) { const t = await load(b.dataset.src); if (t) copy(t); else say('Could not load the file. Try again.'); }
});
const ba = document.querySelector('.ba');
if (ba) ba.querySelector('input').addEventListener('input', (e) => ba.style.setProperty('--x', e.target.value + '%'));
