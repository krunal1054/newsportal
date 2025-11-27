import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function FullNews() {
  const { id } = useParams();
  const { articles } = useSelector((s) => s.news);

  const news = articles[id];

  if (!news) return <h2 className="text-center text-xl mt-10">News Not Found</h2>;

  const title = news.title || news.name || "";
  const desc = news.description || news.summary || "";
  const image =
    news.image ||
    news.image_url ||
    news.enclosure?.link ||
    news.thumbnail ||
    "";
  const sourceUrl = news.url || news.link || news.source?.url || "";

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{title}</h1>

      {image ? (
        <img src={image} alt={title} className="rounded w-full mb-5" />
      ) : null}

      <p className="text-lg leading-relaxed mb-5">
        {desc || "Full article not available."}
      </p>

      {sourceUrl ? (
        <a
          href={sourceUrl}
          target="_blank"
          className="text-blue-600 underline text-lg"
        >
          View Full Article →
        </a>
      ) : (
        <p className="text-gray-500">Source link not available</p>
      )}
    </div>
  );
}
