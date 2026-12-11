import { useCallback, useState, useEffect } from "react";
import type { Genre, LoadStatus, Movie, Review, ReviewInput } from "./types";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import GenreFilter, { type GenreFilterValue } from "./components/GenreFilter";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import ReviewForm from "./components/ReviewForm";
import { getAverageRating } from "./utils/movie";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<GenreFilterValue>("전체");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const normalizedKeyword = keyword.trim().toLowerCase();

  // 불러온 영화 목록에서 실제 장르 목록 추출 (중복 제거)
  const availableGenres: Genre[] = Array.from(
    new Set(movies.flatMap((movie) => movie.genres ?? [])),
  );

  const selectedMovie =
    selectedId === null
      ? null
      : movies.find((movie) => movie.id === selectedId);

  const FAVORITES_STORAGE_KEY = "movie-pick-favorites";

  function loadInitialFavoriteIds(): number[] {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item): item is number => typeof item === "number");
    } catch {
      return [];
    }
  }

  const [favoriteIds, setFavoriteIds] = useState<number[]>(() =>
    loadInitialFavoriteIds(),
  );
  const [viewTab, setViewTab] = useState<"all" | "favorites">("all");

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // 스토리지 접근 실패 시 무시
    }
  }, [favoriteIds]);

  const handleToggleFavorite = useCallback((movieId: number) => {
    setFavoriteIds((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId],
    );
  }, []);
  const handleAddReview = useCallback((movieId: number, input: ReviewInput) => {
    const now = Date.now();
    const newReview: Review = {
      id: now,
      movieId,
      reviewer: {
        id: `user-${now}`,
        nickname: input.nickname,
      },
      rating: input.rating,
      content: input.content,
      createdAt: new Date(now).toISOString().slice(0, 10),
      likeCount: 0,
      isSpoiler: false,
    };

    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId
          ? { ...movie, reviews: [...movie.reviews, newReview] }
          : movie,
      ),
    );
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchesKeyword =
      normalizedKeyword === "" ||
      movie.title.toLowerCase().includes(normalizedKeyword);
    const matchesGenre =
      genre === "전체" || (movie.genres ? movie.genres.includes(genre) : false);

    return matchesKeyword && matchesGenre;
  });

  const visibleMovies =
    viewTab === "favorites"
      ? filteredMovies.filter((movie) => favoriteIds.includes(movie.id))
      : filteredMovies;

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
        <section className="mx-auto max-w-6xl space-y-5">
          {selectedId !== null ? (
            !selectedMovie ? (
              <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
                >
                  ← 목록으로
                </button>
                <p className="text-sm text-slate-300">
                  선택한 영화를 찾을 수 없습니다.
                </p>
              </div>
            ) : (
              <article className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
                >
                  ← 목록으로
                </button>

                <MovieInfo
                  movie={selectedMovie}
                  averageRating={getAverageRating(selectedMovie.reviews)}
                  isFavorite={favoriteIds.includes(selectedMovie.id)}
                  onToggleFavorite={() =>
                    handleToggleFavorite(selectedMovie.id)
                  }
                />
                <Synopsis synopsis={selectedMovie.synopsis} />
                <CastList cast={selectedMovie.cast} />
                <ReviewForm
                  onAddReview={(input) =>
                    handleAddReview(selectedMovie.id, input)
                  }
                />
                <ReviewList reviews={selectedMovie.reviews} />
              </article>
            )
          ) : (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-xl font-bold">
                    영화 목록 ({visibleMovies.length}편)
                  </h1>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewTab("all")}
                      className={`rpimded=;g bprder px-3 py-1 test-xs font-medium ${
                        viewTab === "all"
                          ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                          : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      전체
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewTab("favorites")}
                      className={`rounded-lg border px-3 py-1 test-xs font-medium ${
                        viewTab === "favorites"
                          ? "border-rose-400 bg-rose-500/20 text-rose-200"
                          : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      찜 ({favoriteIds.length})
                    </button>
                  </div>
                </div>

                <SearchBar keyword={keyword} onChangeKeyword={setKeyword} />
              </div>

              <GenreFilter
                genres={availableGenres}
                selectedGenre={genre}
                onSelectGenre={setGenre}
              />

              {visibleMovies.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center text-sm text-slate-400">
                  {viewTab === "favorites"
                    ? "찜한 영화가 없습니다"
                    : "검색 결과가 없습니다"}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleMovies.map((movie, index) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      index={index}
                      isFavorite={favoriteIds.includes(movie.id)}
                      onSelect={(id) => setSelectedId(Number(id))}
                      onToggleFavorite={(id) =>
                        handleToggleFavorite(Number(id))
                      }
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
