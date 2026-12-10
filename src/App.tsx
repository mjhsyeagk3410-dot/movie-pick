import { useCallback, useState, useEffect } from "react";
import type { Genre, LoadStatus, Movie } from "./types";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import GenreFilter, { type GenreFilterValue } from "./components/GenreFilter";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [keyword, setkeyword] = useState<string>("");
  const [genre, setGenre] = useState<GenreFilterValue>("전체");

  const normalizedkeyword = keyword.trim().toLowerCase();

  // 불러온 영화 목록에서 실제 장르 목록 추출 (중복 제거)
  const availableGenres: Genre[] = Array.from(
    new Set(movies.flatMap((movie) => movie.genres ?? [])),
  );

  // 화면에 보여 줄 목록은 상태로 따로 저장하지 않고 렌더링 중 계산
  const visibleMovies = movies.filter((movie) => {
    const matcheskeyword =
      normalizedkeyword === "" ||
      movie.title.toLowerCase().includes(normalizedkeyword);

    const matchesGenre =
      genre === "전체" || (movie.genres ? movie.genres.includes(genre) : false);

    return matcheskeyword && matchesGenre;
  });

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
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-bold">
              영화 목록 ({visibleMovies.length}편)
            </h1>
            <SearchBar keyword={keyword} onChangeKeyword={setkeyword} />
          </div>

          <GenreFilter
            genres={availableGenres}
            selectedGenre={genre}
            onSelectGenre={setGenre}
          />

          {visibleMovies.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center text-sm text-slate-400">
              검색 결과가 없습니다
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleMovies.map((movie, index) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  index={index}
                  onSelect={(id) => {
                    console.log("선택한 영화 ID:", id);
                  }}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
