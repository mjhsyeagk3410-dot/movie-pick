// 출연진
import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

export default function CastList({ cast }: CastListProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white md:text-xl">출연진</h3>
        <span className="text-xs text-slate-400">총 {cast.length}명</span>
      </div>

      {cast.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">
          등록된 출연진 정보가 없습니다.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {cast.map((member) => (
            <li
              key={member.id}
              className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-800/50 p-3.5"
            >
              {/* 프로필 이미지 또는 아바타 대체 아이콘 */}
              {member.profileUrl ? (
                <img
                  src={member.profileUrl}
                  alt={member.name || member.characterName || "출연진"}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-amber-400">
                  {(member.characterName || member.name || "?").slice(0, 1)}
                </div>
              )}

              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-100">
                  {member.characterName
                    ? `${member.characterName} 역`
                    : "배역 미정"}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {member.name || "배우 정보 미정"}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
