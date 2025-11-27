import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeArticle, clearSaved } from '../features/saved/savedSlice';
import { Link } from 'react-router-dom';

export default function Saved() {
  const { items } = useSelector(s => s.saved);
  const dispatch = useDispatch();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Saved Articles</h1>

      {items.length === 0 ? (
        <p>No saved articles.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((it, index) => (
            <div key={it.id} className="card p-4 rounded shadow">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="text-sm text-gray-600">{it.description}</p>

              <div className="mt-2 flex gap-3">

                {/* 🔥 INTERNAL READ PAGE SAME AS NEWSCARD */}
                <Link
                  to={`/news/${index}?saved=true`}
                  className="text-blue-600 font-medium"
                >
                  Open →
                </Link>

                <button
                  onClick={() => dispatch(removeArticle(it.id))}
                  className="px-2 py-1 border rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <button
          onClick={() => dispatch(clearSaved())}
          className="mt-4 btn-primary px-3 py-2 rounded"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
