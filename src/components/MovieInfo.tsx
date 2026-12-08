// 영화 포스터 및 기본 정보
import type { AgeRating, Movie, ShowStatus } from "../types";
import { formatRuntime } from "../utils/movie";

type MovieInfoProps = {
  movie: Movie;
  averageRating: number;
};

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
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
        {/* 포스터 영역 */}
        <div className="mx-auto w-48 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-slate-800 sm:w-56 md:mx-0">
          {movie.posterUrl ? (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} 포스터`}
              className="aspect-[2/3] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full flex-col items-center justify-center p-4 text-center text-slate-400">
              <span className="text-xs uppercase tracking-widest text-slate-500">
                POSTER
              </span>
              <p className="mt-2 text-sm font-semibold text-slate-300">
                {movie.title}
              </p>
            </div>
          )}
        </div>

        {/* 영화 상세 정보 영역 */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            {/* 상영 상태 & 관람 등급 배지 (템플릿 문자열 동적 클래스) */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadgeStyle(
                  movie.status,
                )}`}
              >
                {movie.status}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${getAgeRatingBadgeStyle(
                  movie.ageRating,
                )}`}
              >
                {movie.ageRating}
              </span>
            </div>
          </div>

          {/* 제목 */}
          <h2 className="mt-3 text-2xl font-bold text-white md:text-4xl">
            {movie.title}
          </h2>

          {/* 장르 태그 */}
          <div className="mt-3 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300"
              >
                #{genre}
              </span>
            ))}
          </div>

          {/* 메타 정보 */}
          <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-800 pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-400">감독</dt>
              <dd className="mt-0.5 font-medium text-slate-100">
                {movie.director}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">개봉일</dt>
              <dd className="mt-0.5 font-medium text-slate-100">
                {movie.releaseDate ?? "개봉일 미정"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">상영 시간</dt>
              <dd className="mt-0.5 font-medium text-slate-100">
                {formatRuntime(movie.runtime)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">관람객 평균 평점</dt>
              <dd className="mt-0.5 font-bold text-amber-400">
                ⭐ {averageRating} / 10
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
