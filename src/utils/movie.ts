import type { Movie, Review } from "../types";

// 1. 상영 시간(분)을 "1시간 0분" 또는 "2시간 0분" 형태의 문자열로 변환
export function formatRuntime(minutes: number): string {
  if (minutes <= 0) {
    return "상영 시간 미정";
  }
  const hours = Math.floor(minutes / 60);
  const remainMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainMinutes}분`;
  }
  return `${hours}시간 ${remainMinutes}분`;
}

// 2. 리뷰 배열을 받아 평균 평점(소수점 첫째 자리 숫자)을 계산
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) {
    return 0;
  }
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Number((total / reviews.length).toFixed(1));
}

// 3. 전체 영화 목록에서 현재 보고 있는 영화를 제외한 추천 영화 목록 반환
export function getRecommendedMovies(
  movieList: Movie[],
  currentMovieId: number,
): Movie[] {
  return movieList.filter((movie) => movie.id !== currentMovieId);
}
