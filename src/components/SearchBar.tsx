interface SearchBarProps {
  keyword: string;
  onChangeKeyword: (value: string) => void;
}

export default function SearchBar({
  keyword,
  onChangeKeyword,
}: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <input
        type="text"
        value={keyword}
        onChange={(e) => onChangeKeyword(e.target.value)}
        placeholder="영화 제목 검색 (대소문자 구분 없음)"
        aria-label="영화 제목 검색"
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
      />
      {keyword && (
        <button
          type="button"
          onClick={() => onChangeKeyword("")}
          aria-label="검색어 지우기"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200"
        >
          X
        </button>
      )}
    </div>
  );
}
