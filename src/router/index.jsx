import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../components/layout/RootLayout';
import HomePage from '../pages/HomePage';
import CategoryPage from '../pages/CategoryPage';
import DetailPage from '../pages/DetailPage';
import SearchPage from '../pages/SearchPage';
import FavoritesPage from '../pages/FavoritesPage';
import NotFoundPage from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'html', element: <CategoryPage /> },
      { path: 'css', element: <CategoryPage /> },
      { path: 'js', element: <CategoryPage /> },
      { path: 'html/:slug', element: <DetailPage /> },
      { path: 'css/:slug', element: <DetailPage /> },
      { path: 'js/:slug', element: <DetailPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
