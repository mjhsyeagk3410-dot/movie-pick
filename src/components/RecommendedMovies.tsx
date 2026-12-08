// 추천 영화
import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

type RecommendedMoviesProps = {
  movies: Movie[];
};

export default function RecommendedMovies({ movies }: RecommendedMoviesProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white md:text-xl">추천 영화</h3>
        <span className="text-xs text-slate-400">{movies.length}편</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <article
            key={movie.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-800/40"
          >
            {/* 포스터 영역 */}
            {movie.posterUrl ? (
              <img
                src={movie.posterUrl}
                alt={`${movie.title} 포스터`}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-slate-800 p-4 text-center">
                <span className="text-xs tracking-widest text-slate-500">
                  RECOMMENDED
                </span>
                <p className="mt-1 font-bold text-slate-200">{movie.title}</p>
              </div>
            )}

            {/* 카드 본문 */}
            <div className="flex flex-1 flex-col justiry-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span>{movie.status}</span>
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>

                <h4 className="mt-1.5 text-base font-bold text-white">
                  {movie.title}
                </h4>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">
                  {movie.synopsis}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800 pt-3">
                {movie.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                  >
                    #{genre}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
