import { Link, Outlet } from "react-router-dom";
import { Logo } from "../components/Logo";
import { ArrowRightIcon } from "../components/ui/icons";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export function AdminLayout() {
  useDocumentTitle("Zealthy — mini-EMR");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <Link to="/admin" className="flex items-center gap-3">
            <Logo />
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              mini-EMR
            </span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            Patient portal
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
