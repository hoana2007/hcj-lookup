# HCJ Lookup

Website tra cứu tĩnh (SPA) cho **HTML · CSS · JavaScript**: tìm kiếm fuzzy tức thời, phân loại 3 tab, trang chi tiết có cú pháp, bảng giá trị, ví dụ code và nút copy.

## Tính năng

- Tìm kiếm fuzzy client-side với **Fuse.js** (debounce 150ms), gợi ý tối đa 8 kết quả, highlight từ khóa.
- Phím tắt: `Ctrl/⌘ + K` hoặc `/` để focus search, `↑/↓` điều hướng, `Enter` tìm, `Esc` xóa.
- 3 danh mục HTML / CSS / JavaScript + tab "Tất cả", sync query param `?cat=`.
- Trang chi tiết: breadcrumb, cú pháp, mô tả, bảng giá trị/tham số, ví dụ code, liên quan, mục lục sticky.
- Copy code (Prism.js syntax highlight + fallback clipboard), copy link chia sẻ.
- Dark mode, favorites, recently viewed — lưu trong `localStorage`.
- Responsive 320px → 1280px+, SEO cơ bản (title/meta mỗi trang), 404 page, PWA-ready (static).

## Cấu trúc

```
hjs-lookup/
├── public/            # favicon, _redirects (Netlify)
├── src/
│   ├── data/          # html.json (72), css.json (62), javascript.json (63)
│   ├── components/    # layout / search / common / detail
│   ├── pages/         # Home, Category, Detail, Search, Favorites, 404
│   ├── hooks/         # useSearch, useTheme, useFavorites, useRecent, useDocumentMeta
│   ├── utils/         # searchIndex, clipboard, slugify
│   ├── context/       # AppContext (favorites + recent dùng chung)
│   └── router/        # createBrowserRouter
├── vercel.json        # SPA rewrite
└── vite.config.js     # build + copy 404.html cho GitHub Pages
```

Xem chi tiết: [`docs/project-structure.md`](docs/project-structure.md).

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output: dist/
npm run preview
npm run lint
```

## Thêm dữ liệu

Mỗi mục trong 3 file JSON cùng một schema:

```jsonc
{
  "id": "css-display",
  "slug": "display",
  "category": "css",              // "html" | "css" | "javascript"
  "name": "display",
  "title": "CSS display",
  "summary": "Mô tả ngắn",
  "syntax": "display: <value>;",
  "description": "Mô tả chi tiết (hỗ trợ `code` và **đậm**)",
  "values": [{ "name": "block", "desc": "..." }],
  "examples": [{ "title": "...", "language": "css", "code": "..." }],
  "browserSupport": "All browsers",   // optional
  "related": ["css-position"],        // ID các mục khác
  "tags": ["layout"],
  "updatedAt": "2025-01-01"
}
```

Lưu ý: `slug` phải unique trong category; URL là `/{html|css|js}/{slug}` (JS dùng path `js`).

## Deploy

- **Vercel**: import repo, build `npm run build`, output `dist` — `vercel.json` đã có rewrite.
- **Netlify**: build `npm run build`, publish `dist` — `public/_redirects` đã có sẵn.
- **GitHub Pages**: build rồi publish thư mục `dist`; plugin trong `vite.config.js` tự tạo `dist/404.html` để reload route trực tiếp vẫn hoạt động. Nếu deploy vào repository sub-path, set `base: '/<repo>/'` trong `vite.config.js` (có thể dùng `process.env.VITE_BASE`).

## Nguồn dữ liệu

Nội dung được tổng hợp/tham khảo từ tài liệu chuẩn [MDN Web Docs](https://developer.mozilla.org/) (CC-BY-SA 2.5) và [W3C](https://www.w3.org/). Khi chép thêm nội dung từ MDN, hãy ghi nguồn theo license của họ.

## License

MIT — tự do sử dụng và đóng góp.
