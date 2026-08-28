import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { meGetSummary } from "../lib/api";
import type { PortalSummary } from "../lib/types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { formatDate, formatDateTime, REPEAT_LABELS } from "../lib/format";

export function HomePage() {
  const [summary, setSummary] = useState<PortalSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    meGetSummary()
      .then(setSummary)
      .catch(() => setError("Couldn't load your summary. Please try again."));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!summary) return <p className="text-sm text-gray-500">Loading…</p>;

  const { patient, upcomingAppointments, upcomingRefills } = summary;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Welcome, {patient.name.split(" ")[0]}</h1>
        <p className="text-sm text-gray-500">Here's what's coming up in the next 7 days.</p>
      </div>

      <Card className="p-5">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">Your info</h2>
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-gray-500">Name</dt>
            <dd className="font-medium text-gray-900">{patient.name}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Email</dt>
            <dd className="font-medium text-gray-900">{patient.email}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Date of birth</dt>
            <dd className="font-medium text-gray-900">{patient.dob || "—"}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Phone</dt>
            <dd className="font-medium text-gray-900">{patient.phone || "—"}</dd>
          </div>
        </dl>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Appointments · next 7 days
            </h2>
            <Link to="/portal/appointments" className="text-sm font-medium text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          {upcomingAppointments.length === 0 ? (
            <p className="text-sm text-gray-400">Nothing scheduled this week.</p>
          ) : (
            <ul className="space-y-3">
              {upcomingAppointments.map((a, i) => (
                <li key={`${a.appointmentId}-${i}`} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-900">{a.provider}</p>
                    <p className="text-gray-500">{formatDateTime(a.datetime)}</p>
                  </div>
                  <Badge color="indigo">{REPEAT_LABELS[a.repeat]}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Refills · next 7 days</h2>
            <Link to="/portal/prescriptions" className="text-sm font-medium text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          {upcomingRefills.length === 0 ? (
            <p className="text-sm text-gray-400">No refills due this week.</p>
          ) : (
            <ul className="space-y-3">
              {upcomingRefills.map((r, i) => (
                <li key={`${r.prescriptionId}-${i}`} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-900">
                      {r.medication} <span className="text-gray-500">{r.dosage}</span>
                    </p>
                    <p className="text-gray-500">Refill on {formatDate(r.refillOn)}</p>
                  </div>
                  <Badge color="green">{REPEAT_LABELS[r.refillSchedule]}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
