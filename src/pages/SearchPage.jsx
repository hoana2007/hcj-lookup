import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SearchX } from 'lucide-react';
import CategoryTabs from '../components/common/CategoryTabs';
import SearchResult from '../components/search/SearchResult';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { dataByCategory, search } from '../utils/searchIndex';

const counts = {
  all: Object.values(dataByCategory).reduce((sum, arr) => sum + arr.length, 0),
  html: dataByCategory.html.length,
  css: dataByCategory.css.length,
  javascript: dataByCategory.javascript.length,
};

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('cat') || 'all';
  const [draft, setDraft] = useState(q);

  useEffect(() => setDraft(q), [q]);

  useDocumentMeta(
    q ? `Kết quả tìm kiếm “${q}” | HCJ Lookup` : 'Tìm kiếm | HCJ Lookup',
    'Tìm kiếm fuzzy toàn bộ thẻ HTML, thuộc tính CSS và API JavaScript.',
  );

  const results = useMemo(() => search(q, category), [q, category]);

  const updateCategory = (key) => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('cat');
    else next.set('cat', key);
    setParams(next);
  };

  const submit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (draft.trim()) next.set('q', draft.trim());
    if (category !== 'all') next.set('cat', category);
    setParams(next);
  };

  return (
    <div className="layout-container py-10">
      <div className="mb-7">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tìm kiếm
        </h1>
        <p className="muted mt-2 text-sm">Kết quả fuzzy theo tên, tiêu đề, tag và mô tả.</p>

        <form onSubmit={submit} className="mt-5 flex max-w-2xl gap-2">
          <div className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="input-base !pl-11"
              placeholder="Nhập từ khóa..."
              aria-label="Từ khóa tìm kiếm"
            />
          </div>
          <button type="submit" className="btn-primary shrink-0">Tìm</button>
        </form>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <CategoryTabs value={category} onChange={updateCategory} counts={counts} />
        {q && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            <strong className="text-slate-800 dark:text-white">{results.length}</strong> kết quả cho “{q}”
          </p>
        )}
      </div>

      {results.length ? (
        <div className="card grid gap-1 p-2 sm:grid-cols-2 sm:gap-2">
          {results.map((item) => (
            <SearchResult key={item.id} item={item} query={q} />
          ))}
        </div>
      ) : (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-4 rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
            <SearchX size={28} className="text-slate-400" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            {q ? `Không tìm thấy kết quả cho “${q}”` : 'Bạn chưa nhập từ khóa'}
          </h2>
          <p className="muted mt-2 max-w-md text-sm">
            {q
              ? 'Thử từ khóa khác, hoặc đổi sang tab "Tất cả". Ví dụ: display, map, flex, querySelector.'
              : 'Gõ vào ô tìm kiếm ở trên hoặc bấm Ctrl/⌘ + K để bắt đầu.'}
          </p>
          <Link to="/" className="btn-primary mt-6">Về trang chủ</Link>
        </div>
      )}
    </div>
  );
}
