import { Doctor } from "./doctor.model";

export type Status = 'Admission' | 'In Treatment' | 'Waiting' | 'Discharged' | 'Critical';
export type Department = 'Emergency' | 'ICU' | 'General Ward' | 'Outpatient' | 'Radiology';
export type Priority = 'Critical' | 'Urgent' | 'Standard' | 'Routine';

export interface Patient {
  id: number;
  mrn: string;
  name: string;
  doctorId: number;
  doctor: Doctor;
  status: Status;
  priority: Priority;
  department: Department;
}