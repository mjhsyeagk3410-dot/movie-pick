// 영화 포스터 및 기본 정보
import { useEffect, useState } from "react";
import type { Movie } from "../types";
import { getPosterSrc } from "../utils/poster";

interface MovieInfoProps {
  movie: Movie;
  averageRating: number | null;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export default function MovieInfo({
  movie,
  averageRating,
  isFavorite,
  onToggleFavorite,
}: MovieInfoProps) {
  const [imgError, setImgError] = useState(false);

  // 다른 영화를 선택할 떄 이전 이미지 에러 상태를 초기화
  useEffect(() => {
    setImgError(false);
  }, [movie.id]);

  const posterSrc = getPosterSrc(movie);
  const showPosterImage = Boolean(posterSrc) && !imgError;

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start">
      <div className="w-full max-w-[220px] shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-800">
        {showPosterImage ? (
          <img
            src={posterSrc}
            alt={`${movie.title} 포스터`}
            onError={() => setImgError(true)}
            className="aspect-[2/3] h-full object-cover"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4 text-center text-xs text-slate-100">
            포스터 준비 중
          </div>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-slate-100">{movie.title}</h1>
          {onToggleFavorite && (
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`rounded-lg border px-3 py-1 text-sm font-medium transition ${
                isFavorite
                  ? "border-rose-400/60 bg-rose-500/20 text-rose-200"
                  : "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              {isFavorite ? "♥️ 찜함" : "🤍 찜하기"}
            </button>
          )}
          <p className="text-sm text-amber-300">
            {averageRating !== null
              ? `평균 평점 ⭐ ${averageRating.toFixed(1)}`
              : "리뷰 없음"}
          </p>

          {movie.genres && movie.genres.length > 0 && (
            <p className="text-sm text-slate-400">{movie.genres.join(" • ")}</p>
          )}
        </div>
      </div>
    </div>
  );
}
