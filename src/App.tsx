import { Routes, Route } from "react-router-dom";
import { LoginPage } from "./portal/LoginPage";
import { PortalLayout } from "./portal/PortalLayout";
import { PortalGuard } from "./portal/PortalGuard";
import { HomePage } from "./portal/HomePage";
import { AppointmentsPage } from "./portal/AppointmentsPage";
import { PrescriptionsPage } from "./portal/PrescriptionsPage";
import { AdminLayout } from "./admin/AdminLayout";
import { PatientsListPage } from "./admin/PatientsListPage";
import { NewPatientPage } from "./admin/NewPatientPage";
import { PatientDetailPage } from "./admin/PatientDetailPage";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center text-gray-500">
      <p>Page not found.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/portal"
        element={
          <PortalGuard>
            <PortalLayout />
          </PortalGuard>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="prescriptions" element={<PrescriptionsPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<PatientsListPage />} />
        <Route path="patients/new" element={<NewPatientPage />} />
        <Route path="patients/:id" element={<PatientDetailPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
