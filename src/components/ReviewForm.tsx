import { useState, type FormEvent } from "react";
import type { ReviewInput } from "../types";

interface ReviewFormProps {
  onAddReview: (input: ReviewInput) => void;
}

export default function ReviewForm({ onAddReview }: ReviewFormProps) {
  const [nickname, setNickname] = useState<string>("");
  const [rating, setRating] = useState<number>(5);
  const [content, setContent] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedNickname = nickname.trim();
    const trimmedContent = content.trim();

    if (!trimmedNickname || !trimmedContent) {
      setError("닉네임과 리뷰 내용을 모두 입력해 주세요.");
      return;
    }

    onAddReview({
      nickname: trimmedNickname,
      rating,
      content: trimmedContent,
    });

    setNickname("");
    setRating(5);
    setContent("");
    setError(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
    >
      <h3 className="text-base font-semibold text-slate-100">리뷰 작성</h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="review-nickname"
            className="mb-1 block text-xs text-slate-400"
          >
            닉네임
          </label>
          <input
            id="review-nickname"
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임을 입력하세요"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="review-rating"
            className="mb-1 block text-xs text-slate-400"
          >
            별점
          </label>
          <select
            id="review-rating"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
          >
            <option value={5}>5점 (최고예요)</option>
            <option value={4}>4점 (좋아요)</option>
            <option value={3}>3점 (보통이에요)</option>
            <option value={2}>2점 (아쉬워요)</option>
            <option value={1}>1점 (별로예요)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="review-content"
          className="mb-1 block text-xs text-slate-400"
        >
          리뷰 내용
        </label>
        <textarea
          id="review-content"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="영화에 대한 감상을 남겨 보세요"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
        />
      </div>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      <button
        type="submit"
        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
      >
        리뷰 등록
      </button>
    </form>
  );
}
