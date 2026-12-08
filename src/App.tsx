import CastList from "./components/CastList";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";
import { movies } from "./data/movies"; // 실제 movies.ts 경로에 맞게 조정
import { getAverageRating, getRecommendedMovies } from "./utils/movie"; // 실제 movie.ts 경로에 맞게 조정

export default function App() {
  const mainMovie = movies[0];
  const averageRating = getAverageRating(mainMovie.reviews ?? []);
  const recommendedMovies = getRecommendedMovies(movies, mainMovie.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <MovieInfo movie={mainMovie} averageRating={averageRating} />
        <Synopsis synopsis={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews ?? []} />
        <RecommendedMovies movies={recommendedMovies} />
      </main>
    </div>
  );
}
