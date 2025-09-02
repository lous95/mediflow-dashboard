import { Injectable } from '@angular/core';
import { Department, Patient, Status } from '../../../shared/models/patient.model';
import { DoctorsService } from '../../doctors/services/doctors.service';

@Injectable({
  providedIn: 'root'
})
export class PatientsService {

  private patients: Patient[] = [];

  constructor(private doctorsService: DoctorsService) {}

  getAll(): Patient[] {
    return this.patients;
  }

  getById(id: number): Patient | undefined {
    return this.patients.find(p => p.id === id);
  }

  add(patient: Omit<Patient, 'doctor'>): Patient | null {
    if (this.patients.some(p => p.mrn === patient.mrn)) {
      return null; 
    }

    const doctor = this.doctorsService.getDoctors().find(d => d.id === patient.doctorId);
    if (!doctor) {
      return null; 
    }

    const fullPatient: Patient = { ...patient, doctor };
    this.patients.push(fullPatient);
    return fullPatient;
  }

  update(patient: Omit<Patient, 'doctor'>): Patient | null {
    const index = this.patients.findIndex(p => p.id === patient.id);
    if (index === -1) return null;

    if (this.patients.some(p => p.mrn === patient.mrn && p.id !== patient.id)) {
      return null; 
    }

    const doctor = this.doctorsService.getDoctors().find(d => d.id === patient.doctorId);
    if (!doctor) {
      return null; 
    }

    this.patients[index] = { ...patient, doctor };
    return this.patients[index];
  }

  delete(id: number) {
    this.patients = this.patients.filter(p => p.id !== id);
  }

  updateStatus(id: number, status: Status) {
    const index = this.patients.findIndex(p => p.id === id);
    if (index > -1) {
      this.patients[index] = { ...this.patients[index], status };
      return this.patients[index];
    }
    return undefined;
  }

  getPatientsByDepartment(department: Department, offset: number, limit: number): Patient[] {
    return this.patients.filter(p => p.department === department).slice(offset, offset + limit);
  }

  getTotalByDepartment(department: Department): number {
    return this.patients.filter(p => p.department === department).length;
  }


}
