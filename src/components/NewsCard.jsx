import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { saveArticle, removeArticle } from "../features/saved/savedSlice";
import { Link } from "react-router-dom";

export default function NewsCard({ article, index }) {
  const dispatch = useDispatch();
  const saved = useSelector((s) => s.saved.items);

  const isSaved = saved.find((i) => i.id === article.id);

  const title = article.title || article.name || "";
  const desc = article.description || article.summary || "";
  const image =
    article.image ||
    article.image_url ||
    article.enclosure?.link ||
    article.thumbnail ||
    "";
  const url = article.url || article.link || "#";

  return (
    <div className="card rounded shadow p-4">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded mb-3"
        />
      )}

      <h3 className="font-semibold mb-1">{title}</h3>

      <p className="text-sm text-gray-500 line-clamp-3">{desc}</p>

      <div className="mt-3 flex justify-between items-center">

        {/* ⭐ INTERNAL READ MORE PAGE */}
        <Link to={`/news/${index}`} className="text-blue-600 font-medium">
          Read More →
        </Link>

        {!isSaved ? (
          <button
            onClick={() => dispatch(saveArticle(article))}
            className="px-3 py-1 rounded border"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => dispatch(removeArticle(article.id))}
            className="px-3 py-1 rounded border"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
