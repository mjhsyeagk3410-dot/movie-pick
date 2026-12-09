import { useState, useEffect } from "react";
import type { LoadStatus, Movie } from "./types";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <p className="p-6 text-slate-300">
        상태 개수 준비 완료: {movies.length}편 ({status}){" "}
      </p>
    </div>
  );
}
