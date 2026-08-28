import { Link, Outlet } from "react-router-dom";

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/admin" className="text-lg font-semibold text-gray-900">
            Zealthy <span className="font-normal text-gray-400">· mini-EMR</span>
          </Link>
          <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
            Patient portal →
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
