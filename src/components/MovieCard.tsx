import { useState } from "react";
import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";
import { getPosterSrc } from "../utils/poster";

const POSTER_GRADIENTS = [
  "from-indigo-600 via-purple-600 to-pink-600",
  "from-emerald-600 via-teal-600 to-cyan-600",
  "from-amber-600 via-orange-600 to-rose-600",
  "from-sky-600 via-blue-600 to-violet-600",
];

interface MovieCardProps {
  movie: Movie;
  index?: number;
  isFavorite?: boolean;
  onSelect?: (movieId: Movie["id"]) => void;
  onToggleFavorite?: (movieId: Movie["id"]) => void;
}

export default function MovieCard({
  movie,
  index = 0,
  isFavorite = false,
  onSelect,
  onToggleFavorite,
}: MovieCardProps) {
  const [imgError, setImgError] = useState(false);

  const hasReviews = Array.isArray(movie.reviews) && movie.reviews.length > 0;
  const averageRating = hasReviews ? getAverageRating(movie.reviews) : null;
  const gradientClass =
    POSTER_GRADIENTS[Math.abs(index) % POSTER_GRADIENTS.length];

  const posterSrc = getPosterSrc(movie);
  const showPosterImage = Boolean(posterSrc) && !imgError;

  return (
    <article
      onClick={() => onSelect?.(movie.id)}
      className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:border-slate-600"
    >
      <div className="relative h-56 w-full overflow-hidden bg-slate-800">
        {showPosterImage ? (
          <img
            src={posterSrc}
            alt={`&{movie.title} 포스터`}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full items-end bg-gradient-to-br ${gradientClass} p-4`}
          >
            <span className="rounded bg-slate-950/60 px-2 py-0.5 text-xs font-medium text-slate-100">
              MOVIE #{index + 1}
            </span>
          </div>
        )}

        <button
          type="button"
          aria-label={isFavorite ? "찜 해제" : "찜하기"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(movie.id);
          }}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border text-lg transition ${
            isFavorite
              ? "border-rose-400/60 bg-slate-950/80 text-rose-400"
              : "border-slate-700 bg-slate-950/70 text-slate-200 hover:border-slate-500"
          }`}
        >
          {isFavorite ? "♥️" : "🤍"}
        </button>
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-bold text-slate-100">{movie.title}</h2>
          <span className="shrink-0 rounded bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300">
            {hasReviews && averageRating !== null
              ? `⭐ ${averageRating.toFixed(1)}`
              : "리뷰 없음"}
          </span>
        </div>

        {movie.genres && movie.genres.length > 0 && (
          <p className="text-xs text-slate-400">{movie.genres.join(" • ")}</p>
        )}
      </div>
    </article>
  );
}
