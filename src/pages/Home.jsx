import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLatestNews, setQuery, setCategory, setPage } from '../features/news/newsSlice';
import NewsCard from '../components/NewsCard';

export default function Home(){
  const dispatch = useDispatch();
  const { articles, status, q, category, page, pageSize, total } = useSelector(s=>s.news);
  const [localQ, setLocalQ] = useState(q || '');

  const categories = ['', 'business', 'entertainment', 'health', 'science', 'sports', 'technology', 'world'];

  useEffect(() => {
    dispatch(fetchLatestNews({ q, category, page, pageSize }));
  }, [dispatch, q, category, page, pageSize]);

  // ⭐ UPDATED SMART SEARCH FUNCTION
  const doSearch = (e) => {
    e.preventDefault();

    const text = localQ.toLowerCase().trim();

    const categoryMap = {
      sports: "sports",
      sport: "sports",
      cricket: "sports",

      tech: "technology",
      technology: "technology",
      ai: "technology",

      india: "india",
      bharat: "india",

      world: "world",
      global: "world",

      entertainment: "entertainment",
      bollywood: "entertainment",
      movie: "entertainment",
      film: "entertainment",

      business: "business",
      finance: "business",

      health: "health",
      science: "science",
    };

    // If search keyword matches category → setCategory
    if (categoryMap[text]) {
      dispatch(setCategory(categoryMap[text]));
    } else {
      dispatch(setQuery(localQ)); // Otherwise normal search
    }
  };

  return (
    <div>
      <header className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-2xl font-bold">Latest News</h1>
        <form onSubmit={doSearch} className="flex gap-2">
          <input
            value={localQ}
            onChange={e => setLocalQ(e.target.value)}
            placeholder="Search news..."
            className="border p-2 rounded"
          />
          <button type="submit" className="px-3 py-2 btn-primary rounded">Search</button>
        </form>
      </header>

      {/* 🔥 CATEGORY BUTTONS */}
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => dispatch(setCategory(c))}
            className={`px-3 py-1 rounded ${c === category ? 'btn-primary' : ''}`}
          >
            {c || 'All'}
          </button>
        ))}
      </div>

      {/* STATUS */}
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p className="text-red-600">Failed to load.</p>}

      {/* ⭐ NEWS LIST WITH INDEX */}
      <div className="grid md:grid-cols-3 gap-4">
        {articles?.map((a, i) => (
          <NewsCard key={a.id || i} article={a} index={i} />
        ))}
      </div>

      {/* PAGINATION */}
      <footer className="mt-6 flex items-center justify-between">
        <div>Showing {articles?.length || 0} of {total || 'unknown'}</div>

        <div className="flex gap-2">
          <button
            onClick={() => dispatch(setPage(Math.max(1, page - 1)))}
            className="px-3 py-1 border rounded"
          >
            Prev
          </button>

          <div className="px-3 py-1 border rounded">{page}</div>

          <button
            onClick={() => dispatch(setPage(page + 1))}
            className="px-3 py-1 border rounded"
          >
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}
