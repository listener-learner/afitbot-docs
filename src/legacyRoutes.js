import sections from './legacySections.json';

function resolveSection() {
  const {pathname,hash} = window.location;
  const aliases = sections[pathname.replace(/\/$/,'')];
  if (!aliases || !hash) return;
  let id;
  try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
  if (Object.hasOwn(aliases,id) && !document.getElementById(id)) {
    window.location.replace(aliases[id] + window.location.search);
  }
}
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange',resolveSection);
  window.addEventListener('load',resolveSection);
}
export function onRouteDidUpdate() { resolveSection(); }
