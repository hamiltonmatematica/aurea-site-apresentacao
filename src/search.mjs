export const normalizeSearch = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function searchPages(items, query, limit = 10) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!terms.length || !Array.isArray(items)) return [];
  return items.map(item => {
    const title = normalizeSearch(item.label || item.title);
    const description = normalizeSearch(item.description || '');
    const content = normalizeSearch(item.keywords || '');
    const haystack = `${title} ${description} ${content}`;
    if (!terms.every(term => haystack.includes(term))) return null;
    const score = terms.reduce((sum, term) => sum + (title.startsWith(term) ? 8 : title.includes(term) ? 5 : description.includes(term) ? 2 : 1), 0);
    return { ...item, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score || String(a.label || a.title).localeCompare(String(b.label || b.title), 'pt-BR')).slice(0, limit);
}
