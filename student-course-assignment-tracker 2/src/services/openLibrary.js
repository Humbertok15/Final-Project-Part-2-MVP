const API_BASE = 'https://openlibrary.org';

export async function searchBooks(query, signal) {
  const cleaned = query.trim();
  if (!cleaned) return [];
  const response = await fetch(
    `${API_BASE}/search.json?q=${encodeURIComponent(cleaned)}&limit=8`,
    { signal }
  );
  if (!response.ok) throw new Error('Book search is temporarily unavailable. Please try again.');
  const payload = await response.json();
  return (payload.docs || []).map(book => ({
    key: book.key,
    title: book.title || 'Untitled',
    authors: book.author_name || [],
    year: book.first_publish_year || 'Year unavailable',
    coverId: book.cover_i
  }));
}

export function coverUrl(coverId) {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null;
}
