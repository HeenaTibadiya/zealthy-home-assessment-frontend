import type {
  Appointment,
  Catalog,
  Patient,
  PatientDetail,
  PatientListRow,
  PortalSummary,
  Prescription,
  RefillOccurrence,
  RepeatRule,
} from "./types";

const BASE_URL = import.meta.env.ZEALTHY_API_URL || "http://localhost:4000";
const TOKEN_KEY = "zealthy_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string> | undefined) },
  });

  if (res.status === 204) return undefined as T;

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : undefined;

  if (!res.ok) {
    throw new ApiError(res.status, body?.error || `Request failed (${res.status})`);
  }
  return body as T;
}

// ---- Auth ----
export function login(email: string, password: string) {
  return request<{ token: string; patient: Patient }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// ---- Catalog ----
export function getCatalog() {
  return request<Catalog>("/api/catalog");
}

// ---- Admin: patients ----
export function adminListPatients() {
  return request<PatientListRow[]>("/api/patients");
}

export interface CreatePatientInput {
  name: string;
  email: string;
  password: string;
  dob?: string | null;
  phone?: string | null;
  address?: string | null;
}
export function adminCreatePatient(input: CreatePatientInput) {
  return request<Patient>("/api/patients", { method: "POST", body: JSON.stringify(input) });
}

export function adminGetPatient(id: number) {
  return request<PatientDetail>(`/api/patients/${id}`);
}

export interface UpdatePatientInput {
  name?: string;
  email?: string;
  password?: string;
  dob?: string | null;
  phone?: string | null;
  address?: string | null;
}
export function adminUpdatePatient(id: number, input: UpdatePatientInput) {
  return request<Patient>(`/api/patients/${id}`, { method: "PATCH", body: JSON.stringify(input) });
}

// ---- Admin: appointments ----
export interface AppointmentInput {
  provider: string;
  datetime: string;
  repeat: RepeatRule;
}
export function adminCreateAppointment(patientId: number, input: AppointmentInput) {
  return request<Appointment>(`/api/patients/${patientId}/appointments`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
export function adminUpdateAppointment(id: number, input: Partial<AppointmentInput>) {
  return request<Appointment>(`/api/appointments/${id}`, { method: "PATCH", body: JSON.stringify(input) });
}
export function adminEndAppointment(id: number) {
  return request<Appointment>(`/api/appointments/${id}/end`, { method: "POST" });
}
export function adminDeleteAppointment(id: number) {
  return request<void>(`/api/appointments/${id}`, { method: "DELETE" });
}

// ---- Admin: prescriptions ----
export interface PrescriptionInput {
  medication: string;
  dosage: string;
  quantity: number;
  refillOn: string;
  refillSchedule: RepeatRule;
}
export function adminCreatePrescription(patientId: number, input: PrescriptionInput) {
  return request<Prescription>(`/api/patients/${patientId}/prescriptions`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
export function adminUpdatePrescription(id: number, input: Partial<PrescriptionInput>) {
  return request<Prescription>(`/api/prescriptions/${id}`, { method: "PATCH", body: JSON.stringify(input) });
}
export function adminEndPrescription(id: number) {
  return request<Prescription>(`/api/prescriptions/${id}/end`, { method: "POST" });
}
export function adminDeletePrescription(id: number) {
  return request<void>(`/api/prescriptions/${id}`, { method: "DELETE" });
}

// ---- Patient portal (authenticated) ----
export function meGetSelf() {
  return request<Patient>("/api/me", {}, true);
}
export function meGetSummary() {
  return request<PortalSummary>("/api/me/summary", {}, true);
}
export function meGetAppointments() {
  return request<{ appointments: PortalSummary["upcomingAppointments"] }>("/api/me/appointments", {}, true);
}
export function meGetPrescriptions() {
  return request<{ prescriptions: Prescription[]; upcomingRefills: RefillOccurrence[] }>(
    "/api/me/prescriptions",
    {},
    true
  );
}
