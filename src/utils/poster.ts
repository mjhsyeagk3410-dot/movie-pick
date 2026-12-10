import type { Movie } from "../types";

export const POSTER_BY_TITLE: Record<string, string> = {
  "Last Heaven": "/posters/last-heaven.png",
  "이세계 인싸": "/posters/isekai-inssa.png",
  "사랑이 죽은 세계에서 살아남는법": "/posters/surviving-loveless-world.png",
  "끝난세계에서 피어나": "/posters/bloom-in-ended-world.png",
};

export function getPosterSrc(movie: Pick<Movie, "title">): string | undefined {
  return POSTER_BY_TITLE[movie.title];
}
