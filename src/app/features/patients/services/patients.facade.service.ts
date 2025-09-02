import { Injectable, signal } from '@angular/core';
import { Department, Patient, Status } from '../../../shared/models/patient.model';
import { PatientsService } from './patients.service';

@Injectable({ providedIn: 'root' })
export class PatientsFacadeService {
  private patientsByDept = new Map<Department, ReturnType<typeof signal<Patient[]>>>();

  constructor(private patientsService: PatientsService) {}

  patientsByDepartment(department: Department) {
    if (!this.patientsByDept.has(department)) {
      this.patientsByDept.set(department, signal<Patient[]>([]));
    }
    return this.patientsByDept.get(department)!;
  }

  getPatientById(id: number): Patient | undefined {
    for (let sig of this.patientsByDept.values()) {
      const found = sig().find(p => p.id === id);
      if (found) return found;
    }
    return undefined;
  }

  addPatient(patient: Omit<Patient, 'doctor'>): Patient | null {
    const created = this.patientsService.add(patient);
    if (created) {
      const sig = this.patientsByDepartment(created.department);
      sig.set([...sig(), created]);
    }
    return created;
  }

  updatePatient(patient: Omit<Patient, 'doctor'>): Patient | null {
    const updated = this.patientsService.update(patient);
    if (updated) {
      const sig = this.patientsByDepartment(updated.department);
      sig.set(sig().map(p => (p.id === updated.id ? updated : p)));
    }
    return updated;
  }

  deletePatient(id: number) {
    this.patientsService.delete(id);

    for (let [dept, sig] of this.patientsByDept.entries()) {
      sig.set(sig().filter(p => p.id !== id));
    }
  }

  updatePatientStatus(id: number, status: Status) {
    const updated = this.patientsService.updateStatus(id, status);
    if (updated) {
  
      for (let [dept, sig] of this.patientsByDept.entries()) {
        if (dept === updated.department) {
          sig.set(sig().map(p => (p.id === id ? updated : p)));
        } else {
          sig.set(sig().filter(p => p.id !== id));
        }
      }
    }
  }

  loadPatientsByDepartment(department: Department, offset: number, limit: number) {
    const signalForDept = this.patientsByDepartment(department);
    const current = signalForDept();
    const nextBatch = this.patientsService.getPatientsByDepartment(department, offset, limit);

    const merged = [...current, ...nextBatch].filter(
      (p, index, arr) => arr.findIndex(x => x.id === p.id) === index
    );

    signalForDept.set(merged);
  }

  totalByDepartment(department: Department) {
    return this.patientsService.getTotalByDepartment(department);
  }
}