import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge';
import { getRelated, pathFor } from '../../utils/searchIndex';

export default function RelatedLinks({ item }) {
  const related = getRelated(item);
  if (!related.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {related.map((other) => (
        <Link
          key={other.id}
          to={pathFor(other)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-300"
        >
          <Badge category={other.category} />
          <span className="font-mono text-xs">{other.name}</span>
          <ArrowUpRight size={13} className="text-slate-400" />
        </Link>
      ))}
    </div>
  );
}
