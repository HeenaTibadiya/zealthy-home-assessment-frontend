import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  adminCreateAppointment,
  adminCreatePrescription,
  adminDeleteAppointment,
  adminDeletePrescription,
  adminEndAppointment,
  adminEndPrescription,
  adminGetPatient,
  adminUpdateAppointment,
  adminUpdatePatient,
  adminUpdatePrescription,
  ApiError,
  getCatalog,
} from "../lib/api";
import type { Appointment, Catalog, PatientDetail, Prescription } from "../lib/types";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { PatientForm, type PatientFormValues } from "./components/PatientForm";
import { AppointmentForm } from "./components/AppointmentForm";
import { PrescriptionForm } from "./components/PrescriptionForm";
import { formatDate, formatDateTime, REPEAT_LABELS } from "../lib/format";

type AppointmentModal = { mode: "create" } | { mode: "edit"; appointment: Appointment } | null;
type PrescriptionModal = { mode: "create" } | { mode: "edit"; prescription: Prescription } | null;

export function PatientDetailPage() {
  const { id } = useParams();
  const patientId = Number(id);

  const [detail, setDetail] = useState<PatientDetail | null>(null);
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingPatient, setEditingPatient] = useState(false);
  const [appointmentModal, setAppointmentModal] = useState<AppointmentModal>(null);
  const [prescriptionModal, setPrescriptionModal] = useState<PrescriptionModal>(null);

  const refresh = useCallback(() => {
    adminGetPatient(patientId)
      .then(setDetail)
      .catch(() => setError("Couldn't load this patient."));
  }, [patientId]);

  useEffect(() => {
    refresh();
    getCatalog().then(setCatalog);
  }, [refresh]);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!detail || !catalog) return <p className="text-sm text-gray-500">Loading…</p>;

  const { patient, appointments, prescriptions } = detail;

  async function savePatient(values: PatientFormValues) {
    try {
      await adminUpdatePatient(patientId, {
        name: values.name,
        email: values.email,
        password: values.password || undefined,
        dob: values.dob || null,
        phone: values.phone || null,
        address: values.address || null,
      });
      setEditingPatient(false);
      refresh();
    } catch (err) {
      throw new Error(err instanceof ApiError ? err.message : "Couldn't save patient.");
    }
  }

  async function saveAppointment(values: Parameters<typeof adminCreateAppointment>[1]) {
    try {
      if (appointmentModal?.mode === "edit") {
        await adminUpdateAppointment(appointmentModal.appointment.id, values);
      } else {
        await adminCreateAppointment(patientId, values);
      }
      setAppointmentModal(null);
      refresh();
    } catch (err) {
      throw new Error(err instanceof ApiError ? err.message : "Couldn't save appointment.");
    }
  }

  async function savePrescription(values: Parameters<typeof adminCreatePrescription>[1]) {
    try {
      if (prescriptionModal?.mode === "edit") {
        await adminUpdatePrescription(prescriptionModal.prescription.id, values);
      } else {
        await adminCreatePrescription(patientId, values);
      }
      setPrescriptionModal(null);
      refresh();
    } catch (err) {
      throw new Error(err instanceof ApiError ? err.message : "Couldn't save prescription.");
    }
  }

  async function endAppointment(a: Appointment) {
    if (!confirm(`Stop future occurrences of the ${a.provider} appointment?`)) return;
    await adminEndAppointment(a.id);
    refresh();
  }
  async function deleteAppointment(a: Appointment) {
    if (!confirm(`Delete the ${a.provider} appointment entirely? This can't be undone.`)) return;
    await adminDeleteAppointment(a.id);
    refresh();
  }
  async function endPrescription(p: Prescription) {
    if (!confirm(`Stop future refills of ${p.medication}?`)) return;
    await adminEndPrescription(p.id);
    refresh();
  }
  async function deletePrescription(p: Prescription) {
    if (!confirm(`Delete the ${p.medication} prescription entirely? This can't be undone.`)) return;
    await adminDeletePrescription(p.id);
    refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to="/admin" className="text-sm text-gray-500 hover:text-gray-700">
          ← All patients
        </Link>
      </div>

      <Card className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <h1 className="text-xl font-semibold text-gray-900">{patient.name}</h1>
          <Button variant="secondary" onClick={() => setEditingPatient(true)}>
            Edit patient
          </Button>
        </div>
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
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
          <div>
            <dt className="text-gray-500">Address</dt>
            <dd className="font-medium text-gray-900">{patient.address || "—"}</dd>
          </div>
        </dl>
      </Card>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Appointments</h2>
          <Button onClick={() => setAppointmentModal({ mode: "create" })}>+ New appointment</Button>
        </div>
        <Card className="divide-y divide-gray-100">
          {appointments.length === 0 && <p className="p-5 text-sm text-gray-400">No appointments scheduled.</p>}
          {appointments.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium text-gray-900">{a.provider}</p>
                <p className="text-sm text-gray-500">{formatDateTime(a.datetime)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge color="indigo">{REPEAT_LABELS[a.repeat]}</Badge>
                {a.ended && <Badge color="gray">Ended</Badge>}
                <Button variant="secondary" onClick={() => setAppointmentModal({ mode: "edit", appointment: a })}>
                  Edit
                </Button>
                {a.isRecurring && !a.ended && (
                  <Button variant="secondary" onClick={() => endAppointment(a)}>
                    End recurring
                  </Button>
                )}
                <Button variant="danger" onClick={() => deleteAppointment(a)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </Card>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Prescriptions</h2>
          <Button onClick={() => setPrescriptionModal({ mode: "create" })}>+ New prescription</Button>
        </div>
        <Card className="divide-y divide-gray-100">
          {prescriptions.length === 0 && <p className="p-5 text-sm text-gray-400">No prescriptions on file.</p>}
          {prescriptions.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium text-gray-900">
                  {p.medication} <span className="text-gray-500">{p.dosage}</span>
                </p>
                <p className="text-sm text-gray-500">
                  Qty {p.quantity} · Refill on {formatDate(p.refillOn)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge color="green">{REPEAT_LABELS[p.refillSchedule]}</Badge>
                {p.ended && <Badge color="gray">Ended</Badge>}
                <Button
                  variant="secondary"
                  onClick={() => setPrescriptionModal({ mode: "edit", prescription: p })}
                >
                  Edit
                </Button>
                {p.isRecurring && !p.ended && (
                  <Button variant="secondary" onClick={() => endPrescription(p)}>
                    End refills
                  </Button>
                )}
                <Button variant="danger" onClick={() => deletePrescription(p)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </Card>
      </section>

      {editingPatient && (
        <Modal title="Edit patient" onClose={() => setEditingPatient(false)}>
          <PatientForm mode="edit" initial={patient} onSubmit={savePatient} onCancel={() => setEditingPatient(false)} />
        </Modal>
      )}

      {appointmentModal && (
        <Modal
          title={appointmentModal.mode === "edit" ? "Edit appointment" : "New appointment"}
          onClose={() => setAppointmentModal(null)}
        >
          <AppointmentForm
            initial={appointmentModal.mode === "edit" ? appointmentModal.appointment : undefined}
            onSubmit={saveAppointment}
            onCancel={() => setAppointmentModal(null)}
          />
        </Modal>
      )}

      {prescriptionModal && (
        <Modal
          title={prescriptionModal.mode === "edit" ? "Edit prescription" : "New prescription"}
          onClose={() => setPrescriptionModal(null)}
        >
          <PrescriptionForm
            initial={prescriptionModal.mode === "edit" ? prescriptionModal.prescription : undefined}
            catalog={catalog}
            onSubmit={savePrescription}
            onCancel={() => setPrescriptionModal(null)}
          />
        </Modal>
      )}
    </div>
  );
}
