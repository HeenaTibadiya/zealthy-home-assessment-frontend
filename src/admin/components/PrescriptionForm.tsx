import { useState, type FormEvent } from "react";
import { Field, inputClass } from "../../components/ui/Field";
import { Button } from "../../components/ui/Button";
import type { Catalog, Prescription, RepeatRule } from "../../lib/types";
import { toDateInput } from "../../lib/format";
import type { PrescriptionInput } from "../../lib/api";

export function PrescriptionForm({
  initial,
  catalog,
  onSubmit,
  onCancel,
}: {
  initial?: Prescription;
  catalog: Catalog;
  onSubmit: (values: PrescriptionInput) => Promise<void>;
  onCancel: () => void;
}) {
  const [medication, setMedication] = useState(initial?.medication ?? catalog.medications[0] ?? "");
  const [dosage, setDosage] = useState(initial?.dosage ?? catalog.dosages[0] ?? "");
  const [quantity, setQuantity] = useState(initial?.quantity ?? 1);
  const [refillOn, setRefillOn] = useState(initial ? toDateInput(initial.refillOn) : "");
  const [refillSchedule, setRefillSchedule] = useState<RepeatRule>(initial?.refillSchedule ?? "monthly");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ medication, dosage, quantity: Number(quantity), refillOn, refillSchedule });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Medication">
          <select className={inputClass} value={medication} onChange={(e) => setMedication(e.target.value)}>
            {catalog.medications.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Dosage">
          <select className={inputClass} value={dosage} onChange={(e) => setDosage(e.target.value)}>
            {catalog.dosages.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Quantity">
        <input
          type="number"
          min={1}
          required
          className={inputClass}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Refill date">
          <input
            type="date"
            required
            className={inputClass}
            value={refillOn}
            onChange={(e) => setRefillOn(e.target.value)}
          />
        </Field>
        <Field label="Refill schedule">
          <select
            className={inputClass}
            value={refillSchedule}
            onChange={(e) => setRefillSchedule(e.target.value as RepeatRule)}
          >
            <option value="none">One-time</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
          </select>
        </Field>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : initial ? "Save changes" : "Add prescription"}
        </Button>
      </div>
    </form>
  );
}
