# 📘 Kế hoạch xây dựng Website Mini Tra Cứu HTML / CSS / JavaScript

> **Tên dự án:** html-css-js-lookup
> **Loại:** Website tra cứu tĩnh (static SPA)
> **Phiên bản tài liệu:** 1.0
> **Cập nhật lần cuối:** 2025-01-01

---

## Mục lục

1. [Mục tiêu dự án](#1-mục-tiêu-dự-án)
2. [Tech Stack đề xuất](#2-tech-stack-đề-xuất)
3. [Kiến trúc tổng thể](#3-kiến-trúc-tổng-thể)
4. [Cấu trúc thư mục](#4-cấu-trúc-thư-mục)
5. [Sơ đồ Route](#5-sơ-đồ-route)
6. [Schema dữ liệu](#6-schema-dữ-liệu)
7. [Component chính](#7-component-chính)
8. [Logic tìm kiếm](#8-logic-tìm-kiếm)
9. [Tính năng chi tiết](#9-tính-năng-chi-tiết)
10. [UI / UX Guidelines](#10-ui--ux-guidelines)
11. [Roadmap triển khai](#11-roadmap-triển-khai)
12. [Cách chạy dự án](#12-cách-chạy-dự-án)
13. [Ghi chú quan trọng](#13-ghi-chú-quan-trọng)
14. [Checklist trước khi deploy](#14-checklist-trước-khi-deploy)

---

## 1. Mục tiêu dự án

Xây dựng một website mini cho phép người dùng **tra cứu nhanh** các thuộc tính / thẻ / API của:

- **HTML** – thẻ, thuộc tính, sự kiện
- **CSS** – property, value, pseudo-class, at-rule
- **JavaScript** – method, built-in object, API

### Yêu cầu chính

- Tìm kiếm tức thời (fuzzy search, không cần reload)
- Phân loại theo 3 tab: HTML / CSS / JS
- Trang chi tiết có ví dụ code + nút copy
- Chạy hoàn toàn static (không cần backend), deploy dễ dàng (Vercel / Netlify / GitHub Pages)
- Load nhanh, bundle nhỏ (< 300 KB gzip)

---

## 2. Tech Stack đề xuất

| Thành phần | Lựa chọn | Lý do |
|---|---|---|
| Build tool | **Vite** | Nhanh, cấu hình tối giản |
| UI Framework | **React 18** | Component hóa, dễ mở rộng |
| Routing | **React Router v6** | SPA routing |
| Styling | **Tailwind CSS** | Utility-first, build nhỏ |
| Search | **Fuse.js** | Fuzzy search client-side, ~12KB |
| Syntax Highlight | **Shiki** hoặc **Prism.js** | Hiển thị code đẹp |
| Icons | **Lucide React** | Nhẹ, dễ dùng |
| Data | JSON tĩnh trong `src/data/` | Không cần DB |
| Persistence | `localStorage` | Lưu favorites, theme |

> **Phương án thay thế nhẹ hơn:** Astro + Preact islands (nếu bạn muốn SEO tốt + bundle cực nhỏ). Nhưng với mục đích "mini", Vite + React là đủ.

---

## 3. Kiến trúc tổng thể
──────────────────────┬───────────────────────
    User (Browser) │
└──────────────────────┬───────────────────────┘
│
┌────────▼────────┐
│ SPA (React) │
│ ┌───────────┐ │
│ │ Search UI │ │
│ └─────┬─────┘ │
│ │ │
│ ┌─────▼─────┐ │
│ │ Fuse.js │ │
│ └─────┬─────┘ │
│ │ │
│ ┌─────▼──────┐ │
│ │ JSON Data │ │
│ │ html/css/js│ │
│ └────────────┘ │
└─────────────────┘


Không có backend → toàn bộ dữ liệu được bundle vào app dưới dạng JSON.

---

## 4. Cấu trúc thư mục
hjs-lookup/
├── public/
│ └── favicon.svg
├── src/
│ ├── data/
│ │ ├── html.json
│ │ ├── css.json
│ │ └── javascript.json
│ ├── components/
│ │ ├── layout/
│ │ │ ├── Header.jsx
│ │ │ ├── Sidebar.jsx
│ │ │ └── Footer.jsx
│ │ ├── search/
│ │ │ ├── SearchBar.jsx
│ │ │ └── SearchResult.jsx
│ │ ├── common/
│ │ │ ├── CategoryTabs.jsx
│ │ │ ├── PropertyCard.jsx
│ │ │ ├── CodeBlock.jsx
│ │ │ ├── Badge.jsx
│ │ │ └── ThemeToggle.jsx
│ │ └── detail/
│ │ ├── PropertyHeader.jsx
│ │ ├── SyntaxBox.jsx
│ │ ├── ValuesTable.jsx
│ │ ├── ExamplesSection.jsx
│ │ └── RelatedLinks.jsx
│ ├── pages/
│ │ ├── HomePage.jsx
│ │ ├── CategoryPage.jsx
│ │ ├── DetailPage.jsx
│ │ └── NotFoundPage.jsx
│ ├── hooks/
│ │ ├── useSearch.js
│ │ ├── useTheme.js
│ │ └── useFavorites.js
│ ├── utils/
│ │ ├── searchIndex.js
│ │ ├── slugify.js
│ │ └── clipboard.js
│ ├── router/
│ │ └── index.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── docs/
│ └── project-structure.md
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
├── .prettierrc
└── README.md

---

## 5. Sơ đồ Route

| Route | Mô tả |
|---|---|
| `/` | Trang chủ – Search bar lớn + 3 tab HTML/CSS/JS |
| `/html` | Danh sách toàn bộ thẻ/thuộc tính HTML |
| `/css` | Danh sách toàn bộ property CSS |
| `/js` | Danh sách toàn bộ method/API JavaScript |
| `/html/:slug` | Chi tiết thẻ HTML (VD: `/html/a`, `/html/div`) |
| `/css/:slug` | Chi tiết property CSS (VD: `/css/display`) |
| `/js/:slug` | Chi tiết method JS (VD: `/js/array-map`) |
| `/search?q=...` | Trang kết quả tìm kiếm toàn bộ |
| `*` | 404 |

---

## 6. Schema dữ liệu

Mỗi mục là một object JSON, thống nhất cho cả 3 loại:

```jsonc
{
  "id": "css-display",                 // ID duy nhất
  "slug": "display",                   // dùng cho URL
  "category": "css",                   // "html" | "css" | "javascript"
  "name": "display",                   // tên hiển thị
  "title": "CSS display",              // tiêu đề trang detail
  "summary": "Xác định cách một phần tử được hiển thị.",

  "syntax": "display: <value>;",       // cú pháp
  "description": "Thuộc tính display ...",   // mô tả chi tiết (markdown)

  "values": [                          // các giá trị / tham số
    { "name": "block",  "desc": "Hiển thị dạng block." },
    { "name": "inline", "desc": "Hiển thị dạng inline." },
    { "name": "flex",   "desc": "Hiển thị dạng flex container." }
  ],

  "examples": [                        // ví dụ code
    {
      "title": "Ví dụ cơ bản",
      "language": "css",
      "code": ".box {\n  display: flex;\n}"
    }
  ],

  "browserSupport": "All modern browsers",   // optional
  "related": ["css-position", "css-flex"],    // ID liên quan
  "tags": ["layout", "box-model"],
  "updatedAt": "2025-01-01"
}

Ví dụ file src/data/css.json (rút gọn)
[
  {
    "id": "css-display",
    "slug": "display",
    "category": "css",
    "name": "display",
    "title": "CSS display",
    "summary": "Xác định cách phần tử được hiển thị trong layout.",
    "syntax": "display: <value>;",
    "description": "Thuộc tính `display` quyết định kiểu hộp (box type) của phần tử, ảnh hưởng đến cách phần tử tham gia vào layout.",
    "values": [
      { "name": "block",  "desc": "Phần tử chiếm toàn bộ chiều rộng, xuống dòng." },
      { "name": "inline", "desc": "Phần tử nằm trong dòng văn bản." },
      { "name": "flex",   "desc": "Tạo flex container." },
      { "name": "grid",   "desc": "Tạo grid container." },
      { "name": "none",   "desc": "Ẩn phần tử khỏi layout." }
    ],
    "examples": [
      {
        "title": "Flex container",
        "language": "css",
        "code": ".container {\n  display: flex;\n  gap: 12px;\n}"
      }
    ],
    "related": ["css-flex", "css-grid"],
    "tags": ["layout", "box-model"],
    "updatedAt": "2025-01-01"
  }
]
Ví dụ file src/data/html.json (rút gọn)
[
  {
    "id": "html-a",
    "slug": "a",
    "category": "html",
    "name": "<a>",
    "title": "Thẻ <a> – Anchor",
    "summary": "Tạo siêu liên kết đến trang khác hoặc vị trí trong trang.",
    "syntax": "<a href=\"url\">nội dung</a>",
    "description": "Thẻ `<a>` (anchor) dùng để tạo liên kết. Thuộc tính quan trọng nhất là `href`.",
    "values": [
      { "name": "href",   "desc": "URL đích của liên kết." },
      { "name": "target", "desc": "_blank, _self, _parent, _top" },
      { "name": "rel",    "desc": "Quan hệ giữa trang hiện tại và đích." }
    ],
    "examples": [
      {
        "title": "Liên kết mở tab mới",
        "language": "html",
        "code": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Example</a>"
      }
    ],
    "related": ["html-link", "html-button"],
    "tags": ["link", "navigation"],
    "updatedAt": "2025-01-01"
  }
]
Ví dụ file src/data/javascript.json (rút gọn)
[
  {
    "id": "js-array-map",
    "slug": "array-map",
    "category": "javascript",
    "name": "Array.prototype.map()",
    "title": "Array.prototype.map()",
    "summary": "Tạo mảng mới bằng cách biến đổi từng phần tử.",
    "syntax": "arr.map(callback(element, index, array))",
    "description": "Phương thức `map()` trả về một mảng mới với các phần tử là kết quả của việc gọi `callback` trên từng phần tử của mảng gốc. Không làm thay đổi mảng gốc.",
    "values": [
      { "name": "callback", "desc": "Hàm xử lý từng phần tử." },
      { "name": "thisArg",  "desc": "(optional) Giá trị `this` trong callback." }
    ],
    "examples": [
      {
        "title": "Nhân đôi mỗi phần tử",
        "language": "javascript",
        "code": "const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled); // [2, 4, 6]"
      }
    ],
    "related": ["js-array-filter", "js-array-reduce"],
    "tags": ["array", "iteration"],
    "updatedAt": "2025-01-01"
  }
]
7. Component chính
7.1 SearchBar.jsx
Input có debounce ~150ms

Kết quả dropdown hiển thị tối đa 8 items

Highlight từ khóa khớp

Phím tắt: Ctrl/Cmd + K để focus

7.2 CategoryTabs.jsx
3 tab: HTML / CSS / JavaScript / Tất cả

Sync với query param ?cat=css

7.3 PropertyCard.jsx
Hiển thị: tên, badge category, summary

Click → chuyển trang detail

7.4 CodeBlock.jsx
Syntax highlight bằng Shiki

Nút Copy ở góc phải

Hỗ trợ ngôn ngữ: html, css, javascript

7.5 DetailPage.jsx
Layout dạng 2 cột (desktop):
┌──────────────────────────────────────────────┐
│  Breadcrumb: Trang chủ / CSS / display        │
├──────────────────────────┬───────────────────┤
│  # CSS display           │  📑 Mục lục        │
│  Summary...              │  - Cú pháp         │
│                          │  - Giá trị         │
│  ## Cú pháp              │  - Ví dụ           │
│  display: <value>;       │  - Liên quan       │
│                          │                   │
│  ## Giá trị              │                   │
│  [table]                 │                   │
│                          │                   │
│  ## Ví dụ                │                   │
│  [code block]            │                   │
│                          │                   │
│  ## Liên quan            │                   │
│  [link chips]            │                   │
└──────────────────────────┴───────────────────┘
8. Logic tìm kiếm
8.1 Build index
src/utils/searchIndex.js:
import Fuse from 'fuse.js';
import htmlData from '../data/html.json';
import cssData from '../data/css.json';
import jsData from '../data/javascript.json';

export const allData = [...htmlData, ...cssData, ...jsData];

const fuse = new Fuse(allData, {
  keys: [
    { name: 'name', weight: 0.5 },
    { name: 'title', weight: 0.3 },
    { name: 'tags', weight: 0.15 },
    { name: 'summary', weight: 0.05 },
  ],
  threshold: 0.35,
  includeScore: true,
  ignoreLocation: true,
});

export function search(query, category = 'all') {
  if (!query.trim()) return [];
  const pool = category === 'all'
    ? allData
    : allData.filter((d) => d.category === category);
  const localFuse = category === 'all'
    ? fuse
    : new Fuse(pool, { keys: ['name', 'title', 'tags'], threshold: 0.35 });
  return localFuse.search(query).map((r) => r.item);
}
8.2 Hook useSearch
import { useMemo, useState, useEffect } from 'react';
import { search } from '../utils/searchIndex';

export function useSearch(initial = '') {
  const [query, setQuery] = useState(initial);
  const [category, setCategory] = useState('all');
  const [debounced, setDebounced] = useState(initial);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 150);
    return () => clearTimeout(t);
  }, [query]);

  const results = useMemo(
    () => search(debounced, category),
    [debounced, category]
  );
  return { query, setQuery, category, setCategory, results };
}
9. Tính năng chi tiết
9.1 Tính năng bắt buộc (MVP)
☑ Trang chủ + Search bar
☑ 3 tab HTML / CSS / JS
☑ Danh sách tất cả theo category
☑ Trang chi tiết với cú pháp, mô tả, giá trị, ví dụ code
☑ Nút Copy code
☑ Responsive mobile
☑ SEO cơ bản (title + meta description mỗi trang)
9.2 Tính năng mở rộng (nice-to-have)
□ Dark mode (lưu vào localStorage)
□ Favorites – lưu thuộc tính yêu thích
□ Keyboard shortcuts (/ focus search, Esc clear)
□ Highlight từ khóa trong kết quả
□ Related items (gợi ý thuộc tính liên quan)
□ Chia sẻ link (copy URL trang detail)
□ PWA (offline lookup)
□ Đa ngôn ngữ (vi/en)
□ "Recently viewed"
10. UI / UX Guidelines
Layout: max-width 1100px, padding rộng, font sans-serif

Typography: Inter (heading) + JetBrains Mono (code)

Colors:

HTML: #e34f26 (cam)

CSS: #264de4 (xanh dương)

JS: #f7df1e (vàng) → chữ đen

Badge category: dạng pill nhỏ, có màu tương ứng

Empty state: "Không tìm thấy kết quả cho 'abc' — thử từ khóa khác nhé"

Loading: skeleton card khi data chưa sẵn sàng (nếu load bất đồng bộ)

11. Roadmap triển khai
Giai đoạn	Nội dung	Thời gian ước tính
P1 – Setup	Khởi tạo Vite + React + Tailwind, cấu hình router	0.5 ngày
P2 – Data	Tạo 30–50 mục mẫu mỗi category (JSON)	1–2 ngày
P3 – Core UI	HomePage, SearchBar, CategoryTabs, PropertyCard	1 ngày
P4 – Detail	DetailPage, CodeBlock, ValuesTable, Related	1 ngày
P5 – Polish	Dark mode, Copy button, Responsive, SEO	0.5–1 ngày
P6 – Deploy	Vercel / GitHub Pages + README	0.5 ngày
P7 – Mở rộng	Favorites, PWA, i18n (tùy chọn)	sau

12. Cách chạy dự án
# 1. Cài đặt
npm create vite@latest html-css-js-lookup -- --template react
cd html-css-js-lookup
npm install
npm install react-router-dom fuse.js lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 2. Chạy dev
npm run dev

# 3. Build production
npm run build
npm run preview
13. Ghi chú quan trọng
Giữ JSON nhẹ: mỗi mục nên ngắn gọn (< 2KB). Với 200 mục → ~400KB, chấp nhận được.

Tách data theo category để lazy-load nếu cần (import() động).

Dùng slug làm URL thay vì ID dài → thân thiện SEO.

Đừng dùng DB ở giai đoạn MVP: data tĩnh + fuzzy search là đủ.

Nếu data lớn (> 1000 mục): cân nhắc chuyển sang Astro + Content Collections hoặc tách JSON theo từng folder.

License: nếu bạn chép data từ MDN, hãy ghi nguồn (CC-BY-SA).

14. Checklist trước khi deploy
□ Tất cả route hoạt động (kể cả reload trực tiếp URL)
□ Search có debounce, không lag khi gõ nhanh
□ Copy code hoạt động trên mobile
□ Responsive ở 320px, 768px, 1280px
□ Lighthouse: Performance > 90, Accessibility > 90
□ Có 404 page
□ Title + meta description cho từng trang detail
□ README hướng dẫn đóng góp data