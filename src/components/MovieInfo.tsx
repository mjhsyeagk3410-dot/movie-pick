// 영화 포스터 및 기본 정보
import { useEffect, useState } from "react";
import type { AgeRating, Movie, ShowStatus } from "../types";
import { getPosterSrc } from "../utils/poster";

interface MovieInfoProps {
  movie: Movie;
  averageRating: number | null;
}

// 상영 상태에 따른 배지 색상 반환
function getStatusBadgeStyle(status: ShowStatus): string {
  if (status === "Now Showing") {
    return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
  }
  if (status === "Upcoming") {
    return "bg-sky-500/20 text-sky-300 border-sky-500/40";
  }
  return "bg-slate-700/50 text-slate-300 border-slate-600";
}

// 관람 등급에 따른 배지 색상 반환
function getAgeRatingBadgeStyle(ageRating: AgeRating): string {
  if (ageRating === "All ages") {
    return "bg-lime-500/20 text-lime-300 border-lime-500/40";
  }
  if (ageRating === "Rated15") {
    return "bg-amber-500/20 text-amber-300 border-amber-500/40";
  }
  return "bg-rose-500/20 text-rose-300 border-rose-500/40";
}

export default function MovieInfo({ movie, averageRating }: MovieInfoProps) {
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
          <div className="flex aspect-[2/3] w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4 text-center text-xs test-slate-100">
            포스터 준비 중
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-100">{movie.title}</h1>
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
  );
}
