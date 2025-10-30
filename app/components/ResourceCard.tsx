import Link from "next/link";

interface ResourceCardProps {
  title: string;
  type: "video" | "article" | "pdf";
  description: string;
  author?: string;
  url?: string;
}

const typeColors = {
  video: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  article: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  pdf: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const typeLabels = {
  video: "Video",
  article: "Article",
  pdf: "PDF",
};

export default function ResourceCard({
  title,
  type,
  description,
  author,
  url,
}: ResourceCardProps) {
  return (
    <div className="min-h-32 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      {/* Type Badge */}
      <div className="mb-3">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeColors[type]}`}
        >
          {typeLabels[type]}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        {author && (
          <span className="flex items-center gap-1">
            <span>Submitted by</span>
            <span className="font-medium">@{author}</span>
          </span>
        )}
        {url && (
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            aria-label={`Open ${title}`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            Open
          </Link>
        )}
      </div>
    </div>
  );
}

