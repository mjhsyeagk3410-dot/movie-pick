// Union 타입 3개
// Genre - 영화장르
// AgeRating - 영화 관람 등급
// ShowStatus - 영화 상영 상태
export type Genre = "SF" | "Family" | "animated";
export type AgeRating = "All ages" | "Rated15" | "Restricted";
export type ShowStatus = "Upcoming" | "Now Showing" | "Finished";

// 객체 타입 3개
// Movie - 영화 정보
// CastMember - 출연진 정보
// Review - 관람객 리뷰 정보
export type Movie = {
  id: number;
  title: string;
  releaseDate: string;
  runtime: number;
  genres: string[];
  synopsis: string;
  posterUrl: string;
  rating?: number;
  ageRating?: string;
  director: string;
  cast: CastMember[];
};

export type CastMember = {
  id: number;
  name: string;
  characterName?: string;
  profileUrl?: string;
};

export type Review = {
  id: number;
  movieId: number | string;
  user: Reviwer;
  rating: number;
  content: string;
  createAt: string;
  updatedAt?: string;
  likeCount: number;
  isSpoiler: boolean;
};

export type Reviwer = {
  id: number | string;
  nickname: string;
  profileImageUrl?: string;
};
