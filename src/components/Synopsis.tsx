// 줄거리
type SynopsisProps = {
  synopsis: string;
};

export default function Synopsis({ synopsis }: SynopsisProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg md:p-8">
      <h3 className="text-lg font-bold text-white md:text-xl">줄거리</h3>
      <p className="mt-3 leading-relaxed text-slate-300">{synopsis}</p>
    </section>
  );
}
