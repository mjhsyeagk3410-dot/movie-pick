// 리뷰 및 평점
import type { Review } from "../types";

type ReviewListProps = {
  reviews: Review[];
};

function getRatingColor(rating: number): string {
  if (rating >= 8) {
    return "text-emerald-400";
  }
  if (rating >= 5) {
    return "text-amber-400";
  }
  return "text-rose-400";
}

export default function ReviewList({ reviews }: ReviewListProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white md:text-xl">관람객 리뷰</h3>
        <span className="text-xs text-slate-400">총 {reviews.length}개</span>
      </div>

      {reviews.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">
          아직 등록된 리뷰가 없습니다.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-xl border border-slate-800 bg-slate-800/40 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-100">
                    {review.reviewer.nickname}
                  </span>
                  <span
                    className={`text-sm font-bold ${getRatingColor(review.rating)}`}
                  >
                    ⭐ {review.rating} / 10
                  </span>
                  {review.isSpoiler && (
                    <span className="rounded bg-rose-500/20 px-2 py-0.5 text-xs font-medium text-rose-300">
                      스포일러 포함
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400">
                  {review.createdAt}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {review.content}
              </p>
              <div className="mt-3 text-xs text-slate-400">
                👍 좋아요 {review.likeCount}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
