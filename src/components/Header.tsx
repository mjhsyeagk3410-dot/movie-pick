// 페이지 상단 영역
type HeaderProps = {
  siteTitle?: "PICK 1 CINEMA";
  subtitle?: "오늘의 추천 영화와 관람평을 한눈에 확인하세요";
};

export default function Header({
  siteTitle = "PICK 1 CINEMA",
  subtitle = "오늘의 추천 영화와 관람평을 한눈에 확인하세요",
}: HeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backsrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-extrabold tracking-tight text-amber-400 sm:text-2xl">
          {siteTitle}
        </h1>
        <p className="text-xs test-slate-400 sm:text-sm">{subtitle}</p>
      </div>
    </header>
  );
}
