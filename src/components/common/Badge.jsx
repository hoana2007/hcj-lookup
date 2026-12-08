import { CATEGORIES } from '../../utils/searchIndex';

const styles = {
  html: 'bg-orange-100 text-orange-700 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-500/25',
  css: 'bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/25',
  javascript:
    'bg-yellow-100 text-yellow-800 ring-yellow-200 dark:bg-yellow-400/15 dark:text-yellow-300 dark:ring-yellow-400/25',
  all: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
};

export default function Badge({ category, className = '', label }) {
  const key = CATEGORIES[category] ? category : 'all';
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ring-inset ${styles[key]} ${className}`}
    >
      {label || CATEGORIES[key]?.label || 'ALL'}
    </span>
  );
}
