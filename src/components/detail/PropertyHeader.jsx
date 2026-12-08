import { useState } from 'react';
import { Check, Heart, Link2 } from 'lucide-react';
import Badge from '../common/Badge';
import { useApp } from '../../context/AppContext';
import { copyText } from '../../utils/clipboard';

export default function PropertyHeader({ item }) {
  const { isFavorite, toggleFavorite } = useApp();
  const favorite = isFavorite(item.id);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const ok = await copyText(window.location.href);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mb-8">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge category={item.category} />
        {(item.tags || []).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-mono text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {item.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-slate-600 dark:text-slate-300">
            {item.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={share}
            className="btn-ghost !px-3 !py-2"
            aria-label="Sao chép liên kết trang này"
          >
            {copied ? <Check size={16} className="text-emerald-500" /> : <Link2 size={16} />}
            <span className="hidden sm:inline">{copied ? 'Đã copy' : 'Chia sẻ'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(item.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              favorite
                ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
                : 'border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
            aria-label={favorite ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}
          >
            <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{favorite ? 'Đã lưu' : 'Yêu thích'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
