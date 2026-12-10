import type { Genre } from "../types";

export type GenreFilterValue = Genre | "전체";

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: GenreFilterValue;
  onSelectGenre: (genre: GenreFilterValue) => void;
}

export default function GenreFilter({
  genres,
  selectedGenre,
  onSelectGenre,
}: GenreFilterProps) {
  const options: GenreFilterValue[] = ["전체", ...genres];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="장르 필터">
      {options.map((option) => {
        const isSelected = selectedGenre === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelectGenre(option)}
            className={
              isSelected
                ? "rounded-lg border border-indigo-400 bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                : "rounded-lg border border-slate-800 bg-indigo-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white"
            }
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
