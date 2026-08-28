import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { PatientForm, type PatientFormValues } from "./components/PatientForm";
import { adminCreatePatient, ApiError } from "../lib/api";

export function NewPatientPage() {
  const navigate = useNavigate();

  async function handleSubmit(values: PatientFormValues) {
    try {
      const patient = await adminCreatePatient({
        name: values.name,
        email: values.email,
        password: values.password,
        dob: values.dob || null,
        phone: values.phone || null,
        address: values.address || null,
      });
      navigate(`/admin/patients/${patient.id}`);
    } catch (err) {
      throw new Error(err instanceof ApiError ? err.message : "Couldn't create patient.");
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">New patient</h1>
        <p className="text-sm text-gray-500">Set a password so this patient can log into the portal.</p>
      </div>
      <Card className="p-6">
        <PatientForm mode="create" onSubmit={handleSubmit} onCancel={() => navigate("/admin")} />
      </Card>
    </div>
  );
}
