import { Link } from "react-router";
import type { Article } from "~/types";

interface ArticleDisplayProps {
  article: Article;
}

export function ArticleDisplay({ article }: ArticleDisplayProps) {
  return (
    <Link
      to={`/article/${article.id}`}
      className="block bg-white rounded-2xl border border-[#BABBBF] hover:border-[#707073] shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={article.photo}
          alt={article.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-[#EFE7F6] text-[#5A10A5] rounded-full">
            {article.categoryName}
          </span>
        </div>
        <h3 className="text-xl font-bold text-[#000640] mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {article.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {article.keywords.slice(0, 3).map((keyword, index) => (
            <span
              key={index}
              className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
            >
              {keyword}
            </span>
          ))}
          {article.keywords.length > 3 && (
            <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
              +{article.keywords.length - 3} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
