'use client';

const stats = [
  { value: '50.000+', label: 'Nutzer taeglich' },
  { value: '200+', label: 'Schriftarten' },
  { value: '100%', label: 'Kostenlos' },
  { value: '1-Klick', label: 'Kopieren' },
];

export default function StatsStrip() {
  return (
    <section className="mt-8 md:mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-4 py-4 md:px-5 md:py-5 text-center shadow-sm"
          >
            <p className="text-xl md:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {stat.value}
            </p>
            <p className="mt-1 text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
