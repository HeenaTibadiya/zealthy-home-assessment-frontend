import { useState, type FormEvent } from "react";
import { Field, inputClass } from "../../components/ui/Field";
import { Button } from "../../components/ui/Button";
import type { Appointment, RepeatRule } from "../../lib/types";
import { toDateTimeLocalInput } from "../../lib/format";
import type { AppointmentInput } from "../../lib/api";

export function AppointmentForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Appointment;
  onSubmit: (values: AppointmentInput) => Promise<void>;
  onCancel: () => void;
}) {
  const [provider, setProvider] = useState(initial?.provider ?? "");
  const [datetime, setDatetime] = useState(initial ? toDateTimeLocalInput(initial.datetime) : "");
  const [repeat, setRepeat] = useState<RepeatRule>(initial?.repeat ?? "none");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ provider, datetime: new Date(datetime).toISOString(), repeat });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Provider">
        <input
          required
          placeholder="Dr Jane Doe"
          className={inputClass}
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
        />
      </Field>
      <Field label="Date & time">
        <input
          type="datetime-local"
          required
          className={inputClass}
          value={datetime}
          onChange={(e) => setDatetime(e.target.value)}
        />
      </Field>
      <Field label="Repeats">
        <select
          className={inputClass}
          value={repeat}
          onChange={(e) => setRepeat(e.target.value as RepeatRule)}
        >
          <option value="none">One-time</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </Field>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : initial ? "Save changes" : "Schedule appointment"}
        </Button>
      </div>
    </form>
  );
}
