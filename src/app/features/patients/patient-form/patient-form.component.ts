import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientsFacadeService } from '../services/patients.facade.service';
import { DoctorsFacadeService } from '../../doctors/services/doctors.facade.service';
import { Department, Priority, Status } from '../../../shared/models/patient.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.scss'
})
export class PatientFormComponent implements OnInit {

  editing = false;
  currentPatientId: number | null = null;

  form!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private patientsFacade: PatientsFacadeService,
    public doctorsFacade: DoctorsFacadeService,
    private route: ActivatedRoute,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
     this.form = this.fb.group({
      name: ['', Validators.required],
      mrn: ['', Validators.required],
      status: ['Admission' as Status, Validators.required],
      priority: ['Routine' as Priority, Validators.required],
      department: ['Emergency' as Department, Validators.required],
      doctorId: [1, Validators.required],
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editing = true;
      this.currentPatientId = +idParam;

      const patient = this.patientsFacade.getPatientById(this.currentPatientId);

      if (patient) {
        this.form.patchValue({
          name: patient.name,
          mrn: patient.mrn,
          status: patient.status,
          priority: patient.priority,
          department: patient.department,
          doctorId: patient.doctor.id,
        });
      } else {
        this.editing = false;
        this.currentPatientId = null;
  
      }
    }
  }

  departments: Department[] = ['Emergency', 'ICU', 'General Ward', 'Outpatient', 'Radiology'];
  statuses: Status[] = ['Admission', 'In Treatment', 'Waiting', 'Discharged', 'Critical'];
  priorities: Priority[] = ['Critical', 'Urgent', 'Standard', 'Routine'];

  cancel() {
    this.router.navigate(['/']);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    const patient = {
      id: this.currentPatientId ?? Date.now(),
      name: formValue.name!,
      mrn: formValue.mrn!,
      status: formValue.status!,
      priority: formValue.priority!,
      department: formValue.department!,
      doctorId: formValue.doctorId!,
    };

    let result: any;

    if (this.editing) {
      result = this.patientsFacade.updatePatient(patient);
      if (!result) {
        this.toastService.show(`Failed to update patient. MRN ${formValue.mrn} already exists or doctor not found.`, 'bg-danger text-white');
        return; 
      }
      this.toastService.show('Patient updated successfully', 'bg-success text-white');
    } else {
      result = this.patientsFacade.addPatient(patient);
      if (!result) {
        this.toastService.show(`MRN ${formValue.mrn} already exists!`, 'bg-danger text-white');
        return; 
      }
      this.toastService.show('Patient created successfully', 'bg-success text-white');
    }

    this.router.navigate(['/']); 
  }

}
