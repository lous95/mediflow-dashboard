import { Component, TemplateRef, ViewChild } from '@angular/core';
import { Department, Status } from '../../shared/models/patient.model';
import { CommonModule } from '@angular/common';
import { PanelComponent } from '../panels/panel/panel.component';
import { RouterLink } from '@angular/router';
import { PatientsFacadeService } from '../patients/services/patients.facade.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, PanelComponent, RouterLink, FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
 departments: Department[] = ['Emergency', 'ICU', 'General Ward', 'Outpatient', 'Radiology'];
  statuses: Status[] = ['Admission', 'In Treatment', 'Waiting', 'Discharged', 'Critical'];

  selectedIds: number[] = [];
  newStatus: Status = 'Admission';

  @ViewChild('deleteModal') deleteModal!: TemplateRef<any>;
  @ViewChild('statusModal') statusModal!: TemplateRef<any>;

  constructor(private modal: NgbModal, private patientsFacade: PatientsFacadeService) {}

  toggleSelection(patientId: number) {
    if (this.selectedIds.includes(patientId)) {
      this.selectedIds = this.selectedIds.filter(id => id !== patientId);
    } else {
      this.selectedIds = [...this.selectedIds, patientId];
    }
  }

  confirmDelete() {
    this.modal.open(this.deleteModal, { centered: true });
  }

  deleteSelected(modal: any) {
    this.selectedIds.forEach(id => this.patientsFacade.deletePatient(id));
    this.selectedIds = [];
    modal.close();
  }

  openStatusModal() {
    this.modal.open(this.statusModal, { centered: true });
  }

  applyStatusChange(modal: any) {
    this.selectedIds.forEach(id => this.patientsFacade.updatePatientStatus(id, this.newStatus));
    this.selectedIds = [];
    modal.close();
  }
}
