import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta('404 — Không tìm thấy | HCJ Lookup', 'Trang bạn yêu cầu không tồn tại.');

  return (
    <div className="layout-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 rounded-3xl bg-indigo-50 p-6 dark:bg-indigo-500/10">
        <Compass size={44} className="text-indigo-500" />
      </div>
      <p className="font-mono text-7xl font-extrabold tracking-tighter text-slate-200 dark:text-slate-800">
        404
      </p>
      <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
        Không tìm thấy trang
      </h1>
      <p className="muted mt-3 max-w-md text-sm">
        Đường dẫn này không tồn tại hoặc mục tra cứu đã được đổi tên. Hãy quay lại trang chủ để
        tiếp tục.
      </p>
      <Link to="/" className="btn-primary mt-7">
        <ArrowLeft size={16} /> Về trang chủ
      </Link>
    </div>
  );
}
