import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import PropertyCard from '../components/common/PropertyCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useApp } from '../context/AppContext';
import { getItemById } from '../utils/searchIndex';

export default function FavoritesPage() {
  useDocumentMeta('Yêu thích | HCJ Lookup', 'Danh sách các mục bạn đã lưu để tra cứu nhanh.');
  const { favorites } = useApp();
  const items = favorites.map(getItemById).filter(Boolean);

  return (
    <div className="layout-container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <Heart size={26} className="text-rose-500" fill="currentColor" /> Yêu thích
          </h1>
          <p className="muted mt-2 text-sm">
            {items.length ? `${items.length} mục đã lưu trên trình duyệt này.` : 'Chưa có mục nào được lưu.'}
          </p>
        </div>
      </div>

      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <PropertyCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-4 rounded-2xl bg-rose-50 p-4 dark:bg-rose-500/10">
            <Heart size={28} className="text-rose-400" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Danh sách trống</h2>
          <p className="muted mt-2 max-w-md text-sm">
            Bấm biểu tượng <Heart size={13} className="inline text-rose-500" /> trên bất kỳ mục nào
            để lưu vào đây. Dữ liệu được giữ trong localStorage.
          </p>
          <Link to="/" className="btn-primary mt-6">Khám phá dữ liệu</Link>
        </div>
      )}

      {items.length > 0 && (
        <p className="muted mt-8 flex items-center gap-1.5 text-xs">
          <Trash2 size={13} /> Bấm lại biểu tượng tim trên thẻ để bỏ khỏi danh sách.
        </p>
      )}
    </div>
  );
}
