import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminListPatients } from "../lib/api";
import type { PatientListRow } from "../lib/types";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { formatDate, formatDateTime } from "../lib/format";

export function PatientsListPage() {
  const [patients, setPatients] = useState<PatientListRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminListPatients()
      .then(setPatients)
      .catch(() => setError("Couldn't load patients."));
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Patients</h1>
          <p className="text-sm text-gray-500">{patients ? `${patients.length} patients` : "Loading…"}</p>
        </div>
        <Link to="/admin/patients/new">
          <Button>+ New patient</Button>
        </Link>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {patients && (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Appointments</th>
                <th className="px-4 py-3">Prescriptions</th>
                <th className="px-4 py-3">Next appointment</th>
                <th className="px-4 py-3">Next refill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link to={`/admin/patients/${p.id}`} className="font-medium text-indigo-600 hover:underline">
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.email}</td>
                  <td className="px-4 py-3 text-gray-600">{p.appointmentCount}</td>
                  <td className="px-4 py-3 text-gray-600">{p.prescriptionCount}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {p.nextAppointment ? formatDateTime(p.nextAppointment) : "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.nextRefill ? formatDate(p.nextRefill) : "—"}</td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                    No patients yet. Create one to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
