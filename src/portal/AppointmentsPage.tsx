import { useEffect, useState } from "react";
import { meGetAppointments } from "../lib/api";
import type { AppointmentOccurrence } from "../lib/types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { formatDateTime, REPEAT_LABELS } from "../lib/format";

export function AppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentOccurrence[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    meGetAppointments()
      .then((res) => setAppointments(res.appointments))
      .catch(() => setError("Couldn't load your appointments. Please try again."));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Upcoming appointments</h1>
        <p className="text-sm text-gray-500">Everything scheduled over the next 3 months.</p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {!appointments && !error && <p className="text-sm text-gray-500">Loading…</p>}
      {appointments && appointments.length === 0 && (
        <Card className="p-5 text-sm text-gray-400">No upcoming appointments.</Card>
      )}

      {appointments && appointments.length > 0 && (
        <Card className="divide-y divide-gray-100">
          {appointments.map((a, i) => (
            <div key={`${a.appointmentId}-${i}`} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-medium text-gray-900">{a.provider}</p>
                <p className="text-sm text-gray-500">{formatDateTime(a.datetime)}</p>
              </div>
              <Badge color="indigo">{REPEAT_LABELS[a.repeat]}</Badge>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
