import { Link } from 'react-router-dom';
import { CornerDownLeft } from 'lucide-react';
import Badge from '../common/Badge';
import Highlight from '../common/Highlight';
import { pathFor } from '../../utils/searchIndex';

export default function SearchResult({ item, query = '', active = false, onClick, compact = false }) {
  return (
    <Link
      to={pathFor(item)}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl px-3 transition ${
        compact ? 'py-2.5' : 'py-3.5'
      } ${active ? 'bg-indigo-50 dark:bg-indigo-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
    >
      <Badge category={item.category} />
      <div className="min-w-0 flex-1">
        <div className="truncate font-mono text-sm font-semibold text-slate-900 dark:text-white">
          <Highlight text={item.name} query={query} />
        </div>
        {!compact && (
          <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
            <Highlight text={item.summary} query={query} />
          </div>
        )}
      </div>
      {compact && active ? (
        <CornerDownLeft size={14} className="shrink-0 text-indigo-500" />
      ) : (
        <span className="shrink-0 text-xs text-slate-300 dark:text-slate-600">↗</span>
      )}
    </Link>
  );
}
