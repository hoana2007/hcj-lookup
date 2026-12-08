import Fuse from 'fuse.js';
import htmlData from '../data/html.json';
import cssData from '../data/css.json';
import jsData from '../data/javascript.json';

export const CATEGORIES = {
  html: { key: 'html', label: 'HTML', path: 'html', color: '#e34f26' },
  css: { key: 'css', label: 'CSS', path: 'css', color: '#264de4' },
  javascript: { key: 'javascript', label: 'JavaScript', path: 'js', color: '#f7df1e' },
};

export const PATH_TO_CATEGORY = { html: 'html', css: 'css', js: 'javascript' };
export const CATEGORY_TO_PATH = { html: 'html', css: 'css', javascript: 'js' };

export const dataByCategory = {
  html: htmlData,
  css: cssData,
  javascript: jsData,
};

export const allData = [...htmlData, ...cssData, ...jsData];

const fuseOptions = {
  keys: [
    { name: 'name', weight: 0.5 },
    { name: 'title', weight: 0.3 },
    { name: 'tags', weight: 0.15 },
    { name: 'summary', weight: 0.05 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  includeScore: true,
  minMatchCharLength: 1,
};

const globalFuse = new Fuse(allData, fuseOptions);
const fuseByCategory = Object.fromEntries(
  Object.entries(dataByCategory).map(([key, data]) => [key, new Fuse(data, fuseOptions)]),
);

/** Tìm kiếm fuzzy theo từ khóa và (tuỳ chọn) category. */
export function search(query, category = 'all') {
  if (!query || !query.trim()) return [];
  const q = query.trim();
  if (category === 'all') return globalFuse.search(q).map((r) => r.item);
  const fuse = fuseByCategory[category];
  return fuse ? fuse.search(q).map((r) => r.item) : [];
}

/** Lấy một mục theo category + slug (dùng cho trang chi tiết). */
export function getItem(category, slug) {
  const pool = dataByCategory[category];
  return pool ? pool.find((item) => item.slug === slug) : undefined;
}

export function getItemById(id) {
  return allData.find((item) => item.id === id);
}

/** Các mục liên quan đã tồn tại trong dataset. */
export function getRelated(item, limit = 6) {
  if (!item) return [];
  return (item.related || [])
    .map((id) => getItemById(id))
    .filter(Boolean)
    .slice(0, limit);
}

/** Đường dẫn URL tới trang chi tiết. */
export function pathFor(item) {
  return `/${CATEGORY_TO_PATH[item.category] || item.category}/${item.slug}`;
}

export function categoryLabel(category) {
  return CATEGORIES[category]?.label || category;
}

export const TOTAL_ITEMS = allData.length;
