import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Braces, Code2, Hash, Heart, History, Sparkles } from 'lucide-react';
import SearchBar from '../components/search/SearchBar';
import CategoryTabs from '../components/common/CategoryTabs';
import PropertyCard from '../components/common/PropertyCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useApp } from '../context/AppContext';
import { allData, dataByCategory, getItemById, TOTAL_ITEMS, CATEGORIES, pathFor } from '../utils/searchIndex';

const categoryCards = [
  {
    key: 'html',
    icon: Code2,
    desc: 'Thẻ, thuộc tính và sự kiện HTML',
    accent: 'from-orange-500 to-red-500',
    text: 'text-html',
  },
  {
    key: 'css',
    icon: Hash,
    desc: 'Property, value, pseudo-class, at-rule',
    accent: 'from-blue-600 to-indigo-600',
    text: 'text-css',
  },
  {
    key: 'javascript',
    icon: Braces,
    desc: 'Method, built-in object và Web API',
    accent: 'from-amber-400 to-yellow-500',
    text: 'text-js',
  },
];

export default function HomePage() {
  useDocumentMeta(
    'HCJ Lookup — Tra cứu HTML · CSS · JavaScript',
    'Tra cứu nhanh thẻ HTML, thuộc tính CSS và API JavaScript. Tìm kiếm tức thời, ví dụ code và nút copy.',
  );

  const [category, setCategory] = useState('all');
  const [visible, setVisible] = useState(12);
  const { favorites, recent } = useApp();

  const counts = useMemo(
    () => ({
      all: TOTAL_ITEMS,
      html: dataByCategory.html.length,
      css: dataByCategory.css.length,
      javascript: dataByCategory.javascript.length,
    }),
    [],
  );

  const list = useMemo(
    () => (category === 'all' ? allData : allData.filter((item) => item.category === category)),
    [category],
  );

  const favoriteItems = favorites.map(getItemById).filter(Boolean).slice(0, 4);
  const recentItems = recent.map(getItemById).filter(Boolean).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-300/25 blur-3xl dark:bg-indigo-600/10" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl dark:bg-sky-600/10" />

        <div className="layout-container relative py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
            <Sparkles size={13} /> Tra cứu nhanh, không cần đăng nhập
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            HTML · CSS · JavaScript{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
              tra cứu trong tích tắc
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
            Tìm thẻ, thuộc tính, API và method chỉ với một cú gõ. Xem cú pháp, giá trị và ví dụ code
            kèm nút copy — hoàn toàn offline-friendly.
          </p>

          <div className="mx-auto mt-8 max-w-2xl text-left">
            <SearchBar size="hero" autoFocus />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><kbd className="kbd">Ctrl</kbd> + <kbd className="kbd">K</kbd> tìm kiếm</span>
            <span className="flex items-center gap-1"><kbd className="kbd">/</kbd> focus nhanh</span>
            <span className="flex items-center gap-1"><kbd className="kbd">Esc</kbd> xóa</span>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-sm">
            <div>
              <strong className="text-2xl font-extrabold text-slate-900 dark:text-white">{TOTAL_ITEMS}</strong>
              <span className="ml-1.5 text-slate-500 dark:text-slate-400">mục tra cứu</span>
            </div>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
            <div>
              <strong className="text-2xl font-extrabold text-slate-900 dark:text-white">3</strong>
              <span className="ml-1.5 text-slate-500 dark:text-slate-400">danh mục</span>
            </div>
          </div>
        </div>
      </section>

      <div className="layout-container py-12">
        {/* Category cards */}
        <section aria-labelledby="categories-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 id="categories-heading" className="section-title text-2xl">Chọn danh mục</h2>
              <p className="muted mt-1 text-sm">Duyệt toàn bộ dữ liệu theo từng chủ đề.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {categoryCards.map((card) => {
              const Icon = card.icon;
              const cat = CATEGORIES[card.key];
              return (
                <Link
                  key={card.key}
                  to={`/${cat.path}`}
                  className="card-interactive group relative overflow-hidden p-6"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent}`} />
                  <div className={`inline-flex rounded-xl bg-slate-100 p-2.5 dark:bg-slate-800 ${card.text}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className={`mt-4 text-xl font-extrabold ${card.text}`}>{cat.label}</h3>
                  <p className="muted mt-1 text-sm">{card.desc}</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {counts[card.key]} mục
                    </span>
                    <ArrowRight size={16} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent & favorites */}
        {(recentItems.length > 0 || favoriteItems.length > 0) && (
          <section className="mt-12 grid gap-6 md:grid-cols-2">
            {recentItems.length > 0 && (
              <div className="card p-5">
                <div className="mb-4 flex items-center gap-2">
                  <History size={17} className="text-indigo-500" />
                  <h2 className="section-title">Đã xem gần đây</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentItems.map((item) => (
                    <Link
                      key={item.id}
                      to={pathFor(item)}
                      className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-slate-700 hover:bg-indigo-100 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/20"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {favoriteItems.length > 0 && (
              <div className="card p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Heart size={17} className="text-rose-500" fill="currentColor" />
                  <h2 className="section-title">Yêu thích của bạn</h2>
                  <Link to="/favorites" className="ml-auto text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    Xem tất cả →
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {favoriteItems.map((item) => (
                    <Link
                      key={item.id}
                      to={pathFor(item)}
                      className="rounded-lg bg-rose-50 px-2.5 py-1.5 font-mono text-xs text-rose-700 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-300"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Explore grid */}
        <section className="mt-14" aria-labelledby="explore-heading">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="explore-heading" className="section-title text-2xl">Khám phá dữ liệu</h2>
              <p className="muted mt-1 text-sm">Bấm vào một mục để xem cú pháp, giá trị và ví dụ.</p>
            </div>
            <CategoryTabs value={category} onChange={(key) => { setCategory(key); setVisible(12); }} counts={counts} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, visible).map((item) => (
              <PropertyCard key={item.id} item={item} />
            ))}
          </div>

          {visible < list.length && (
            <div className="mt-8 text-center">
              <button type="button" onClick={() => setVisible((v) => v + 12)} className="btn-primary">
                <BookOpen size={16} /> Xem thêm {Math.min(12, list.length - visible)} mục
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
