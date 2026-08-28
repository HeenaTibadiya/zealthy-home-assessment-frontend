import { useState, type FormEvent } from "react";
import { Field, inputClass } from "../../components/ui/Field";
import { Button } from "../../components/ui/Button";
import type { Patient } from "../../lib/types";

export interface PatientFormValues {
  name: string;
  email: string;
  password: string;
  dob: string;
  phone: string;
  address: string;
}

export function PatientForm({
  mode,
  initial,
  onSubmit,
  onCancel,
}: {
  mode: "create" | "edit";
  initial?: Patient;
  onSubmit: (values: PatientFormValues) => Promise<void>;
  onCancel?: () => void;
}) {
  const [values, setValues] = useState<PatientFormValues>({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    password: "",
    dob: initial?.dob ?? "",
    phone: initial?.phone ?? "",
    address: initial?.address ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function set<K extends keyof PatientFormValues>(key: K, value: PatientFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Full name">
        <input
          required
          className={inputClass}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>
      <Field label="Email">
        <input
          type="email"
          required
          className={inputClass}
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </Field>
      <Field label={mode === "create" ? "Password" : "New password (leave blank to keep current)"}>
        <input
          type="text"
          required={mode === "create"}
          minLength={6}
          placeholder={mode === "create" ? "" : "••••••••"}
          className={inputClass}
          value={values.password}
          onChange={(e) => set("password", e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Date of birth">
          <input
            type="date"
            className={inputClass}
            value={values.dob}
            onChange={(e) => set("dob", e.target.value)}
          />
        </Field>
        <Field label="Phone">
          <input className={inputClass} value={values.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
      </div>
      <Field label="Address">
        <input className={inputClass} value={values.address} onChange={(e) => set("address", e.target.value)} />
      </Field>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : mode === "create" ? "Create patient" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
