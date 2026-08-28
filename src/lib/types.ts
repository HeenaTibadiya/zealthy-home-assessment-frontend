export type RepeatRule = "none" | "weekly" | "monthly" | "quarterly";

export interface Patient {
  id: number;
  name: string;
  email: string;
  dob: string | null;
  phone: string | null;
  address: string | null;
  createdAt: string;
}

export interface PatientListRow extends Patient {
  appointmentCount: number;
  prescriptionCount: number;
  nextAppointment: string | null;
  nextRefill: string | null;
}

export interface Appointment {
  id: number;
  patientId: number;
  provider: string;
  datetime: string;
  repeat: RepeatRule;
  endDate: string | null;
  isRecurring: boolean;
  ended: boolean;
}

export interface Prescription {
  id: number;
  patientId: number;
  medication: string;
  dosage: string;
  quantity: number;
  refillOn: string;
  refillSchedule: RepeatRule;
  endDate: string | null;
  isRecurring: boolean;
  ended: boolean;
}

export interface PatientDetail {
  patient: Patient;
  appointments: Appointment[];
  prescriptions: Prescription[];
}

export interface AppointmentOccurrence {
  appointmentId: number;
  provider: string;
  datetime: string;
  repeat: RepeatRule;
  ended: boolean;
}

export interface RefillOccurrence {
  prescriptionId: number;
  medication: string;
  dosage: string;
  quantity: number;
  refillOn: string;
  refillSchedule: RepeatRule;
  ended: boolean;
}

export interface PortalSummary {
  patient: Patient;
  upcomingAppointments: AppointmentOccurrence[];
  upcomingRefills: RefillOccurrence[];
}

export interface Catalog {
  medications: string[];
  dosages: string[];
}
