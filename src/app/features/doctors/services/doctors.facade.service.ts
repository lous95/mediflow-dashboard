import { Injectable, signal } from '@angular/core';
import { Doctor } from '../../../shared/models/doctor.model';
import { DoctorsService } from './doctors.service';

@Injectable({
  providedIn: 'root'
})
export class DoctorsFacadeService {

  doctors = signal<Doctor[]>([]);

  constructor(private doctorsService: DoctorsService) {
    this.loadDoctors();
  }

  private loadDoctors() {
    this.doctors.set(this.doctorsService.getDoctors());
  }
  
}
