# Cấu trúc dự án (chi tiết)

## Tổng quan kiến trúc

```
Browser → SPA (React 18)
          ├─ SearchBar / CategoryTabs → useSearch (debounce 150ms)
          │                          → Fuse.js → allData (3 file JSON)
          ├─ PropertyCard / SearchResult → DetailPage
          └─ localStorage: theme, favorites, recent
```

Không có backend. Toàn bộ dữ liệu được bundle dưới dạng JSON tĩnh (~197 mục).

## Route

| Route | Component | Mô tả |
|---|---|---|
| `/` | `HomePage` | Hero + search + category cards + grid khám phá |
| `/html`, `/css`, `/js` | `CategoryPage` | Danh sách theo danh mục + bộ lọc |
| `/html/:slug`, `/css/:slug`, `/js/:slug` | `DetailPage` | Chi tiết một mục |
| `/search?q=...&cat=...` | `SearchPage` | Kết quả toàn bộ |
| `/favorites` | `FavoritesPage` | Mục đã lưu |
| `*` | `NotFoundPage` | 404 |

## Files

### `src/data/`
- `html.json` — 72 mục: thẻ, thuộc tính, sự kiện.
- `css.json` — 62 mục: property, value, pseudo-class, at-rule, hàm CSS.
- `javascript.json` — 63 mục: method array/string/object, Math, Promise, DOM, syntax hiện đại.

### `src/utils/searchIndex.js`
- `allData`, `dataByCategory`: nguồn dữ liệu đã gộp.
- `search(query, category)`: fuzzy search với Fuse.js, weights `name 0.5 / title 0.3 / tags 0.15 / summary 0.05`, `threshold 0.35`.
- `getItem(category, slug)`, `getItemById(id)`, `getRelated(item)`.
- `pathFor(item)`: map `javascript → /js/...`.

### `src/hooks/`
- `useSearch` — debounce + gọi `search`.
- `useTheme` — dark/light, lưu `hcj-theme`.
- `useFavorites` — lưu id trong `hcj-favorites`.
- `useRecent` — tối đa 8 id gần nhất trong `hcj-recent`.
- `useDocumentMeta` — cập nhật title + meta description.

### `src/components/`
- `layout/` — `RootLayout` (AppProvider + ScrollToTop), `Header`, `Footer`.
- `search/` — `SearchBar` (dropdown, keyboard), `SearchResult`.
- `common/` — `Badge`, `CategoryTabs`, `PropertyCard`, `CodeBlock`, `Highlight`, `MarkdownText`, `ThemeToggle`.
- `detail/` — `PropertyHeader`, `SyntaxBox`, `ValuesTable`, `ExamplesSection`, `RelatedLinks`.

### `src/context/AppContext.jsx`
Provider dùng chung để favorites/recent đồng bộ giữa Header, HomePage, card và trang chi tiết.

## Bundle

- React + ReactDOM, React Router, Fuse.js, Prism.js, Lucide React (tree-shaken).
- Mục tiêu < 300KB gzip — thực tế tùy phiên bản dependency.

## Checklist deploy

- [x] Route reload trực tiếp (Netlify `_redirects`, Vercel rewrite, GH Pages `404.html`)
- [x] Search debounce, không lag
- [x] Copy code có fallback
- [x] Responsive
- [x] 404 page
- [x] Title + meta mỗi trang
