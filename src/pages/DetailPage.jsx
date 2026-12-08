import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Home, List } from 'lucide-react';
import PropertyHeader from '../components/detail/PropertyHeader';
import SyntaxBox from '../components/detail/SyntaxBox';
import ValuesTable from '../components/detail/ValuesTable';
import ExamplesSection from '../components/detail/ExamplesSection';
import RelatedLinks from '../components/detail/RelatedLinks';
import MarkdownText from '../components/common/MarkdownText';
import Badge from '../components/common/Badge';
import NotFoundPage from './NotFoundPage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useApp } from '../context/AppContext';
import {
  CATEGORIES,
  CATEGORY_TO_PATH,
  dataByCategory,
  getItem,
  PATH_TO_CATEGORY,
  pathFor,
} from '../utils/searchIndex';

const toc = [
  { id: 'cu-phap', label: 'Cú pháp' },
  { id: 'mo-ta', label: 'Mô tả' },
  { id: 'gia-tri', label: 'Giá trị / Tham số' },
  { id: 'vi-du', label: 'Ví dụ' },
  { id: 'lien-quan', label: 'Liên quan' },
];

export default function DetailPage() {
  const { slug } = useParams();
  const pathCategory = useLocation().pathname.split('/')[1];
  const category = PATH_TO_CATEGORY[pathCategory];
  const item = category ? getItem(category, slug) : undefined;
  const { addRecent } = useApp();

  useDocumentMeta(
    item ? `${item.title} | HCJ Lookup` : 'Không tìm thấy | HCJ Lookup',
    item ? `${item.summary} Xem cú pháp, giá trị và ví dụ ${item.name} trên HCJ Lookup.` : undefined,
  );

  useEffect(() => {
    if (item) addRecent(item.id);
  }, [item, addRecent]);

  if (!item) return <NotFoundPage />;

  const pool = dataByCategory[item.category];
  const index = pool.findIndex((x) => x.id === item.id);
  const prev = index > 0 ? pool[index - 1] : null;
  const next = index >= 0 && index < pool.length - 1 ? pool[index + 1] : null;
  const config = CATEGORIES[item.category];

  return (
    <div className="layout-container py-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500"
      >
        <Link to="/" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400">
          <Home size={13} /> Trang chủ
        </Link>
        <span>/</span>
        <Link
          to={`/${CATEGORY_TO_PATH[item.category]}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          {config.label}
        </Link>
        <span>/</span>
        <span className="max-w-[60vw] truncate font-mono text-slate-600 dark:text-slate-300">
          {item.name}
        </span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        {/* Main content */}
        <article className="min-w-0">
          <PropertyHeader item={item} />

          <div className="space-y-10">
            <SyntaxBox item={item} />

            <section id="mo-ta" className="scroll-mt-24">
              <h2 className="section-title mb-3">Mô tả</h2>
              <div className="prose-doc">
                <MarkdownText text={item.description} />
              </div>
              {item.browserSupport && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span><strong>Hỗ trợ trình duyệt:</strong> {item.browserSupport}</span>
                </div>
              )}
            </section>

            <section id="gia-tri" className="scroll-mt-24">
              <h2 className="section-title mb-3">Giá trị / Tham số</h2>
              <ValuesTable values={item.values} />
            </section>

            <section id="vi-du" className="scroll-mt-24">
              <h2 className="section-title mb-4">Ví dụ</h2>
              <ExamplesSection examples={item.examples} />
            </section>

            <section id="lien-quan" className="scroll-mt-24">
              <h2 className="section-title mb-4">Liên quan</h2>
              <RelatedLinks item={item} />
            </section>
          </div>

          {/* Prev / Next */}
          <div className="mt-12 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
            {prev ? (
              <Link to={pathFor(prev)} className="card-interactive group flex items-center gap-3 p-4">
                <ArrowLeft size={17} className="shrink-0 text-slate-400 transition group-hover:-translate-x-1" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Trước đó</div>
                  <div className="truncate font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">{prev.name}</div>
                </div>
              </Link>
            ) : <span />}
            {next && (
              <Link to={pathFor(next)} className="card-interactive group flex items-center justify-end gap-3 p-4 text-right">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tiếp theo</div>
                  <div className="truncate font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">{next.name}</div>
                </div>
                <ArrowRight size={17} className="shrink-0 text-slate-400 transition group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </article>

        {/* Sidebar TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="card p-5">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
                <List size={16} className="text-indigo-500" /> Mục lục
              </div>
              <nav className="space-y-1" aria-label="Mục lục trang">
                {toc.map((entry) => (
                  <a
                    key={entry.id}
                    href={`#${entry.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                  >
                    {entry.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="card mt-4 p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
                <BookOpen size={16} className="text-indigo-500" /> Danh mục
              </div>
              <Badge category={item.category} />
              <p className="muted mt-3 text-xs leading-5">
                Cập nhật lần cuối: {item.updatedAt}. Nếu phát hiện sai sót, hãy đóng góp qua file
                JSON tương ứng trong <code className="font-mono">src/data/</code>.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
