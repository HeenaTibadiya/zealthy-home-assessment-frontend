import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/auth";

export function PortalGuard({ children }: { children: ReactNode }) {
  const { patient, loading } = useAuth();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-gray-500">Loading…</div>;
  }
  if (!patient) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
