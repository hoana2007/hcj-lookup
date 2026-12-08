import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import SearchResult from './SearchResult';
import { useSearch } from '../../hooks/useSearch';

const MAX_DROPDOWN = 8;

export default function SearchBar({
  size = 'compact',
  initialQuery = '',
  autoFocus = false,
  className = '',
}) {
  const navigate = useNavigate();
  const { query, setQuery, results } = useSearch(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const isHero = size === 'hero';
  const shown = results.slice(0, MAX_DROPDOWN);

  const focusInput = () => {
    inputRef.current?.focus();
    inputRef.current?.select();
    setOpen(true);
  };

  useEffect(() => {
    if (autoFocus) focusInput();
  }, [autoFocus]);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        focusInput();
        return;
      }
      if (event.key === '/' && !typing) {
        event.preventDefault();
        focusInput();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    function onMouseDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  useEffect(() => setActiveIndex(0), [query]);

  const goToSearch = () => {
    const q = query.trim();
    if (!q) {
      focusInput();
      return;
    }
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setOpen(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (query) {
        setQuery('');
        event.preventDefault();
      } else {
        setOpen(false);
        inputRef.current?.blur();
      }
      return;
    }
    if (!open || !shown.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (i + 1) % shown.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => (i - 1 + shown.length) % shown.length);
    } else if (event.key === 'Enter' && activeIndex >= 0 && shown[activeIndex]) {
      event.preventDefault();
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToSearch();
        }}
        role="search"
      >
        <div className="relative">
          <Search
            size={isHero ? 20 : 17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Tìm thẻ HTML, thuộc tính CSS, API JS..."
            aria-label="Tìm kiếm"
            autoComplete="off"
            className={`input-base ${isHero ? 'h-14 pl-12 pr-28 text-base shadow-lg' : 'h-10 pl-10 pr-20'} [&::-webkit-search-cancel-button]:hidden`}
          />
          <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-2">
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  focusInput();
                }}
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                aria-label="Xoá từ khóa"
              >
                <X size={15} />
              </button>
            )}
            {isHero ? (
              <button type="submit" className="btn-primary !px-4 !py-2">
                Tìm kiếm
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex">⌘K</kbd>
            )}
          </div>
        </div>
      </form>

      {open && query.trim() && (
        <div className="card absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-[70vh] overflow-y-auto p-2 animate-fade-in">
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {results.length ? `Kết quả (${results.length})` : 'Không có kết quả'}
          </div>
          {shown.length > 0 ? (
            <div>
              {shown.map((item, index) => (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="rounded-xl"
                >
                  <SearchResult
                    item={item}
                    query={query}
                    active={index === activeIndex}
                    compact
                    onClick={() => {
                      setOpen(false);
                      inputRef.current?.blur();
                    }}
                  />
                </div>
              ))}
              {results.length > MAX_DROPDOWN && (
                <button
                  type="button"
                  onClick={goToSearch}
                  className="mt-1 w-full rounded-xl px-3 py-2 text-center text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
                >
                  Xem tất cả {results.length} kết quả →
                </button>
              )}
            </div>
          ) : (
            <div className="px-3 pb-4 pt-1 text-sm text-slate-500 dark:text-slate-400">
              Không tìm thấy kết quả cho “{query}” — thử từ khóa khác nhé.
            </div>
          )}
          <div className="mt-1 hidden items-center gap-3 border-t border-slate-100 px-3 pt-2 text-[10px] text-slate-400 dark:border-slate-800 sm:flex">
            <span className="flex items-center gap-1">
              <kbd>↑</kbd><kbd>↓</kbd> điều hướng
            </span>
            <span className="flex items-center gap-1"><kbd>Enter</kbd> mở tìm kiếm</span>
            <span className="flex items-center gap-1"><kbd>Esc</kbd> xóa</span>
          </div>
        </div>
      )}
    </div>
  );
}
