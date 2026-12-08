import { useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import SearchBar from '../search/SearchBar';
import ThemeToggle from '../common/ThemeToggle';
import { useApp } from '../../context/AppContext';

const navItems = [
  { to: '/html', label: 'HTML', dot: 'bg-html' },
  { to: '/css', label: 'CSS', dot: 'bg-css' },
  { to: '/js', label: 'JavaScript', dot: 'bg-js ring-1 ring-slate-300 dark:ring-slate-600' },
];

function Logo() {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="HCJ Lookup — Trang chủ">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 font-extrabold text-white shadow-sm transition group-hover:scale-105">
        H
      </span>
      <span className="hidden text-base font-extrabold tracking-tight text-slate-900 sm:block dark:text-white">
        HCJ<span className="text-indigo-600 dark:text-indigo-400">.</span>Lookup
      </span>
    </Link>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [params] = useSearchParams();
  const { favorites } = useApp();
  const q = location.pathname === '/search' ? params.get('q') || '' : '';

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
      <div className="layout-container flex h-16 items-center gap-3">
        <Logo />

        <nav className="ml-3 hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <span className={`h-2 w-2 rounded-full ${item.dot}`} />
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={linkClass}>
            <Heart size={15} />
            Yêu thích
            {favorites.length > 0 && (
              <span className="rounded-full bg-rose-100 px-1.5 text-[10px] font-bold text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </nav>

        <div className="ml-auto hidden w-full max-w-sm sm:block">
          <SearchBar initialQuery={q} />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="btn-ghost !px-2.5 md:hidden"
            aria-label="Mở menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className="layout-container pb-3 sm:hidden">
        <SearchBar initialQuery={q} />
      </div>

      {menuOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
          aria-label="Menu di động"
        >
          <div className="mx-auto flex max-w-layout flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/favorites" onClick={() => setMenuOpen(false)} className={linkClass}>
              <Heart size={15} /> Yêu thích ({favorites.length})
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
