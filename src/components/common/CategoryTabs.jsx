import { CATEGORIES } from '../../utils/searchIndex';

const dots = {
  html: 'bg-html',
  css: 'bg-css',
  javascript: 'bg-js ring-1 ring-slate-300 dark:ring-slate-600',
};

export default function CategoryTabs({ value = 'all', onChange, counts }) {
  const tabs = [
    { key: 'all', label: 'Tất cả' },
    ...Object.values(CATEGORIES).map((c) => ({ key: c.key, label: c.label })),
  ];

  return (
    <div
      role="tablist"
      aria-label="Lọc theo danh mục"
      className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 p-1 dark:border-slate-800 dark:bg-slate-900/70"
    >
      {tabs.map((tab) => {
        const active = value === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              active
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {tab.key !== 'all' && <span className={`h-2 w-2 rounded-full ${dots[tab.key]}`} />}
            {tab.label}
            {counts && (
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {counts[tab.key] ?? 0}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
