 type UserRole = 'patient' | 'doctor' | 'admin';
 interface User {
  id: string;
  role: UserRole;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  gender?: string;
  dob?: string;
  createdAt: string;
}

 interface Clinic {
  id: string;
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  addressLine1?: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
}

 interface Specialty {
  id: number;
  name: string;
}

 interface Doctor {
  userId: string;
  user: User;
  registrationNumber?: string;
  experienceYears: number;
  about?: string;
  consultationFee: number;
  clinic?: Clinic;
  specialties: Specialty[];
  rating: number;
  reviewCount: number;
}

 interface DoctorSchedule {
  id: string;
  doctorId: string;
  weekday: number; // 0=Sun, 6=Sat
  startTime: string;
  endTime: string;
  slotMinutes: number;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  doctorId: string;
  doctor: Doctor;
  patientId: string;
  patient: User;
  clinic?: Clinic;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  doctorId: string;
  patientId: string;
  patient: User;
  rating: number;
  comment?: string;
  createdAt: string;
}

export const specialties: Specialty[] = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Dermatology' },
  { id: 3, name: 'Endocrinology' },
  { id: 4, name: 'Gastroenterology' },
  { id: 5, name: 'General Medicine' },
  { id: 6, name: 'Gynecology' },
  { id: 7, name: 'Neurology' },
  { id: 8, name: 'Orthopedics' },
  { id: 9, name: 'Pediatrics' },
  { id: 10, name: 'Psychiatry' },
  { id: 11, name: 'Radiology' },
  { id: 12, name: 'Surgery' },
];

export const clinics: Clinic[] = [
  {
    id: '1',
    name: 'Apollo Hospital',
    description: 'Leading multi-specialty hospital',
    city: 'Delhi',
    state: 'Delhi',
    addressLine1: 'Mathura Road, Sarita Vihar',
    phone: '+91-11-2682-5858',
  },
  {
    id: '2', 
    name: 'Fortis Healthcare',
    description: 'Premium healthcare services',
    city: 'Mumbai',
    state: 'Maharashtra',
    addressLine1: 'Mulund Goregaon Link Road',
    phone: '+91-22-6754-4444',
  },
  {
    id: '3',
    name: 'Max Super Speciality Hospital',
    description: 'Advanced medical care',
    city: 'Bangalore',
    state: 'Karnataka',
    addressLine1: 'Whitefield Main Road',
    phone: '+91-80-2851-2851',
  },
];

const users: User[] = [
  {
    id: 'doc1',
    role: 'doctor',
    email: 'dr.sharma@example.com',
    firstName: 'Rajesh',
    lastName: 'Sharma',
    phone: '+91-98765-43210',
    createdAt: '2023-01-15T10:00:00Z',
  },
  {
    id: 'doc2',
    role: 'doctor', 
    email: 'dr.patel@example.com',
    firstName: 'Priya',
    lastName: 'Patel',
    phone: '+91-98765-43211',
    createdAt: '2023-02-10T10:00:00Z',
  },
  {
    id: 'doc3',
    role: 'doctor',
    email: 'dr.kumar@example.com', 
    firstName: 'Amit',
    lastName: 'Kumar',
    phone: '+91-98765-43212',
    createdAt: '2023-03-05T10:00:00Z',
  },
  {
    id: 'patient1',
    role: 'patient',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+91-98765-43213',
    createdAt: '2023-04-01T10:00:00Z',
  },
];

export const Doctor: Doctor[] = [
  {
    userId: 'doc1',
    user: users[0],
    registrationNumber: 'MCI-12345',
    experienceYears: 15,
    about: 'Experienced cardiologist specializing in interventional cardiology and heart failure management.',
    consultationFee: 10000, // ₹1000
    clinic: clinics[0],
    specialties: [specialties[0]],
    rating: 4.8,
    reviewCount: 245,
  },
  {
    userId: 'doc2',
    user: users[1],
    registrationNumber: 'MCI-12346',
    experienceYears: 12,
    about: 'Dermatologist with expertise in cosmetic dermatology and skin cancer treatment.',
    consultationFee: 8000, // ₹800
    clinic: clinics[1],
    specialties: [specialties[1]],
    rating: 4.6,
    reviewCount: 189,
  },
  {
    userId: 'doc3',
    user: users[2],
    registrationNumber: 'MCI-12347',
    experienceYears: 10,
    about: 'General medicine practitioner focusing on preventive care and chronic disease management.',
    consultationFee: 6000, // ₹600
    clinic: clinics[2],
    specialties: [specialties[4]],
    rating: 4.7,
    reviewCount: 156,
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    doctorId: 'doc1',
    patientId: 'patient1',
    patient: users[3],
    rating: 5,
    comment: 'Excellent doctor with great bedside manner. Highly recommend!',
    createdAt: '2023-10-15T14:30:00Z',
  },
  {
    id: '2',
    doctorId: 'doc1',
    patientId: 'patient1',
    patient: users[3],
    rating: 4,
    comment: 'Very knowledgeable and thorough examination.',
    createdAt: '2023-10-10T09:15:00Z',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    doctorId: 'doc1',
    doctor: Doctor[0],
    patientId: 'patient1',
    patient: users[3],
    clinic: clinics[0],
    startsAt: '2024-01-15T10:00:00Z',
    endsAt: '2024-01-15T10:30:00Z',
    status: 'confirmed',
    notes: 'Regular checkup',
    createdAt: '2024-01-10T15:00:00Z',
  },
];