import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../lib/auth";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-100"
  }`;

export function PortalLayout() {
  const { patient, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <span className="text-lg font-semibold text-gray-900">Zealthy</span>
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
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>{patient?.name}</span>
            <button onClick={logout} className="rounded-md px-2 py-1 text-gray-500 hover:bg-gray-100">
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
