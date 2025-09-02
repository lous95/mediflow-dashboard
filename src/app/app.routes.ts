import { Routes } from '@angular/router';
import { LayoutComponent } from './features/layout/layout.component';
import { PatientFormComponent } from './features/patients/patient-form/patient-form.component';

export const routes: Routes = [
  { path: '', component: LayoutComponent },
  { path: 'patients/new', component: PatientFormComponent },
  { path: 'patients/:id/edit', component: PatientFormComponent },
  { path: '**', redirectTo: '' }
];