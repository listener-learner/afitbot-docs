// The local-search worker invokes this before computing tree relationships.
// Keep the highest ranked hit per article, preferring its title when available.
export function sortSearchResults(results) {
  const unique = new Map();
  for (const hit of results) {
    const doc = hit.document;
    const page = hit.page || doc;
    if (page.b) page.b = page.b.filter((v,i,a) => i === 0 || v !== a[i-1]);
    const previous = unique.get(doc.u);
    if (!previous || (hit.type === 0 && previous.type !== 0)) unique.set(doc.u, hit);
  }
  results.splice(0, results.length, ...unique.values());
  results.forEach((hit,index) => {hit.index = index;});
}
