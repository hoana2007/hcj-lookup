import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import CategoryTabs from '../components/common/CategoryTabs';
import PropertyCard from '../components/common/PropertyCard';
import NotFoundPage from './NotFoundPage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  CATEGORIES,
  CATEGORY_TO_PATH,
  dataByCategory,
  PATH_TO_CATEGORY,
  search,
} from '../utils/searchIndex';

const counts = {
  all: Object.values(dataByCategory).reduce((sum, arr) => sum + arr.length, 0),
  html: dataByCategory.html.length,
  css: dataByCategory.css.length,
  javascript: dataByCategory.javascript.length,
};

export default function CategoryPage() {
  const pathCategory = useLocation().pathname.split('/')[1];
  const navigate = useNavigate();
  const category = PATH_TO_CATEGORY[pathCategory];
  const [query, setQuery] = useState('');

  const valid = Boolean(category);
  const config = valid ? CATEGORIES[category] : null;

  useDocumentMeta(
    valid ? `${config.label} — Tra cứu ${config.label} | HCJ Lookup` : 'Không tìm thấy | HCJ Lookup',
    valid ? `Danh sách toàn bộ ${counts[category]} mục ${config.label} để tra cứu nhanh.` : undefined,
  );

  const items = useMemo(() => {
    if (!valid) return [];
    const q = query.trim();
    return q ? search(q, category) : dataByCategory[category];
  }, [query, category, valid]);

  if (!valid) return <NotFoundPage />;

  return (
    <div className="layout-container py-10">
      <div className="mb-8">
        <nav className="mb-4 text-xs font-medium text-slate-400 dark:text-slate-500">
          <span className="hover:text-indigo-600">Trang chủ</span> / <span className="text-slate-600 dark:text-slate-300">{config.label}</span>
        </nav>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-mono text-5xl font-extrabold" style={{ color: category === 'javascript' ? '#d1a900' : config.color }}>
              {config.label}
            </h1>
            <p className="muted mt-2 text-sm">
              {counts[category]} mục · cú pháp, ví dụ và gợi ý liên quan
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Lọc trong ${config.label}...`}
              className="input-base !pl-10"
              aria-label={`Lọc danh mục ${config.label}`}
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <CategoryTabs
          value={category}
          counts={counts}
          onChange={(key) => navigate(key === 'all' ? '/' : `/${CATEGORY_TO_PATH[key]}`)}
        />
      </div>

      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <PropertyCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="card p-10 text-center">
          <p className="text-slate-600 dark:text-slate-300">
            Không tìm thấy kết quả cho “{query}” — thử từ khóa khác nhé.
          </p>
        </div>
      )}
    </div>
  );
}
