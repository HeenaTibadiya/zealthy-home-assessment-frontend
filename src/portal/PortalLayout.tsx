import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Logo } from "../components/Logo";
import { UserMenu } from "../components/UserMenu";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
    isActive ? "bg-indigo-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  }`;

export function PortalLayout() {
  const { patient, logout } = useAuth();
  useDocumentTitle("Zealthy — Patient Portal");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="flex gap-1">
              <NavLink to="/portal" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/portal/appointments" className={navLinkClass}>
                Appointments
              </NavLink>
              <NavLink to="/portal/prescriptions" className={navLinkClass}>
                Prescriptions
              </NavLink>
            </nav>
          </div>
          {patient && <UserMenu patient={patient} onLogout={logout} />}
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
