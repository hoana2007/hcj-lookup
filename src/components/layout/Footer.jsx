import { Link } from 'react-router-dom';
import { Heart, Github } from 'lucide-react';
import { TOTAL_ITEMS } from '../../utils/searchIndex';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="layout-container flex flex-col items-center justify-between gap-4 py-8 text-sm sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-bold text-slate-800 dark:text-white">HCJ Lookup</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tra cứu nhanh HTML · CSS · JavaScript — {TOTAL_ITEMS} mục dữ liệu, hoàn toàn static.
          </p>
          <p className="mt-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
            @copyright hoana2007
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/html" className="hover:text-indigo-600 dark:hover:text-indigo-400">HTML</Link>
          <Link to="/css" className="hover:text-indigo-600 dark:hover:text-indigo-400">CSS</Link>
          <Link to="/js" className="hover:text-indigo-600 dark:hover:text-indigo-400">JS</Link>
          <span className="inline-flex items-center gap-1">
            Làm với <Heart size={12} className="text-rose-500" fill="currentColor" />
          </span>
          <a
            href="https://github.com/hoana2007/hcj-lookup"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="GitHub"
          >
            <Github size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
