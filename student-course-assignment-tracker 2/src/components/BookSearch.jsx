import { useState } from 'react';
import { Search, BookOpen, ExternalLink } from 'lucide-react';
import { coverUrl, searchBooks } from '../services/openLibrary';

export default function BookSearch() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) return;
    setLoading(true); setError(''); setSearched(true);
    try { setBooks(await searchBooks(query)); }
    catch (err) { setError(err.message || 'Unable to search books.'); setBooks([]); }
    finally { setLoading(false); }
  }

  return (
    <section className="panel book-panel">
      <div className="section-heading"><div><span className="eyebrow">DISCOVER RESOURCES</span><h2>Textbook finder</h2></div><span className="panel-icon"><BookOpen size={19} /></span></div>
      <p className="muted">Search millions of books using the Open Library catalog.</p>
      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-input"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by title, subject, or author..." aria-label="Search books" /></div>
        <button className="button button-primary" disabled={loading || !query.trim()}>{loading ? 'Searching…' : 'Search'}</button>
      </form>
      {error && <p className="error-text" role="alert">{error}</p>}
      {searched && !loading && !error && books.length === 0 && <p className="empty-state">No books found. Try another search.</p>}
      {books.length > 0 && <div className="book-results">{books.map(book => (
        <article className="book-result" key={book.key}>
          {coverUrl(book.coverId) ? <img src={coverUrl(book.coverId)} alt="" /> : <div className="book-placeholder"><BookOpen /></div>}
          <div><strong>{book.title}</strong><span>{book.authors.slice(0, 2).join(', ') || 'Author unavailable'}</span><small>{book.year}</small></div>
          <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer" aria-label={`Open ${book.title}`}><ExternalLink size={16} /></a>
        </article>
      ))}</div>}
      <div className="api-credit">Book data provided by Open Library.</div>
    </section>
  );
}
