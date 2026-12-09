import { useCallback, useState, useEffect } from "react";
import type { LoadStatus, Movie } from "./types";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadMovies = useCallback(async () => {
    try {
      setStatus("loading");
      setErrorMessage(null);

      const response = await fetch("/api/movies.json");
      if (!response.ok) {
        throw new Error(`요청 실패 (상태 코드: ${response.status})`);
      }

      const data: Movie[] = await response.json();
      setMovies(data);
      setStatus("success");
    } catch (error) {
      setMovies([]);
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "영화를 불러오지 못했습니다.",
      );
    } finally {
      // 필요 시 마무리 작업
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      {status === "loading" && <p className="text-slate-300">불러오는 중...</p>}

      {status === "error" && (
        <div className="space-y-3 rounded-lg border border-rose-500/40 bg-rose-950/30 p-4">
          <p className="font-semibold text-rose-300">
            영화를 불러오지 못했습니다
          </p>
          {errorMessage && (
            <p className="text-sm text-rose-200/80">{errorMessage}</p>
          )}
          <button
            type="button"
            onClick={loadMovies}
            className="rounded bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-white"
          >
            다시 시도
          </button>
        </div>
      )}

      {status === "success" && (
        <section className="mx-auto max-w-4xl space-y-4">
          <h1 className="text-xl font-bold">영화 목록 ({movies.length}편)</h1>
          <ul className="grid gap-3 sm:grid-cols-2">
            {movies.map((movie) => (
              <li
                key={movie.id}
                className="rounded-lg border border-slate-800 bg-slate-900 p-4"
              >
                <p className="font-semibold">{movie.title}</p>
                {movie.genres && (
                  <p className="mt-1 text-xs text-slate-400">
                    {movie.genres.join(" • ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
