import { useEffect, useState } from "react";
import { meGetPrescriptions } from "../lib/api";
import type { Prescription, RefillOccurrence } from "../lib/types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { formatDate, REPEAT_LABELS } from "../lib/format";

export function PrescriptionsPage() {
  const [data, setData] = useState<{ prescriptions: Prescription[]; upcomingRefills: RefillOccurrence[] } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    meGetPrescriptions()
      .then(setData)
      .catch(() => setError("Couldn't load your prescriptions. Please try again."));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Your prescriptions</h1>
        <p className="text-sm text-gray-500">Refill schedule over the next 3 months.</p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {!data && !error && <p className="text-sm text-gray-500">Loading…</p>}
      {data && data.prescriptions.length === 0 && (
        <Card className="p-5 text-sm text-gray-400">No prescriptions on file.</Card>
      )}

      {data &&
        data.prescriptions.map((p) => {
          const refills = data.upcomingRefills.filter((r) => r.prescriptionId === p.id);
          return (
            <Card key={p.id} className="p-5">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <p className="font-medium text-gray-900">
                    {p.medication} <span className="text-gray-500">{p.dosage}</span>
                  </p>
                  <p className="text-sm text-gray-500">Quantity: {p.quantity}</p>
                </div>
                <div className="flex items-center gap-2">
                  {p.ended && <Badge color="gray">Ended</Badge>}
                  <Badge color="green">{REPEAT_LABELS[p.refillSchedule]}</Badge>
                </div>
              </div>

              {refills.length === 0 ? (
                <p className="text-sm text-gray-400">No refills scheduled in the next 3 months.</p>
              ) : (
                <ul className="space-y-1 border-t border-gray-100 pt-3 text-sm">
                  {refills.map((r, i) => (
                    <li key={i} className="text-gray-700">
                      Refill on {formatDate(r.refillOn)}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          );
        })}
    </div>
  );
}
