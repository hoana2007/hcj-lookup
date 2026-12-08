import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import Badge from './Badge';
import { useApp } from '../../context/AppContext';
import { pathFor } from '../../utils/searchIndex';

export default function PropertyCard({ item }) {
  const { isFavorite, toggleFavorite } = useApp();
  const favorite = isFavorite(item.id);

  return (
    <article className="card-interactive group flex h-full flex-col p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Badge category={item.category} />
          <h3 className="mt-2 truncate font-mono text-[15px] font-semibold text-slate-900 dark:text-white">
            {item.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(item.id)}
          aria-label={favorite ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}
          className={`-mr-1 -mt-1 shrink-0 rounded-lg p-1.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            favorite
              ? 'text-rose-500'
              : 'text-slate-300 hover:bg-slate-100 hover:text-rose-500 dark:text-slate-600 dark:hover:bg-slate-800'
          }`}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p className="line-clamp-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {item.summary}
      </p>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {(item.tags || []).slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
        <Link
          to={pathFor(item)}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-indigo-600 opacity-0 transition group-hover:opacity-100 focus:opacity-100 dark:text-indigo-400"
          aria-label={`Xem chi tiết ${item.name}`}
        >
          Xem <ArrowUpRight size={13} />
        </Link>
      </div>
    </article>
  );
}
