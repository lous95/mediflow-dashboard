import { Injectable } from '@angular/core';
import { Doctor } from '../../../shared/models/doctor.model';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {

  private doctors: Doctor[] = [
    { id: 1, name: 'Dr. Rodriguez' },
    { id: 2, name: 'Dr. Smith' },
    { id: 3, name: 'Dr. Lee' },
    { id: 4, name: 'Dr. Patel' },
    { id: 5, name: 'Dr. Khan' },
  ];

  getDoctors(): Doctor[] {
    return this.doctors;
  }
}
