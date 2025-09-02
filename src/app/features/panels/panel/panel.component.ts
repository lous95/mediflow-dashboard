import { Component, Input, ViewChild, OnInit, Output, EventEmitter, effect } from '@angular/core';
import { Department, Patient } from '../../../shared/models/patient.model';
import { CommonModule } from '@angular/common';
import { PatientCardComponent } from '../../../shared/components/patient-card/patient-card.component';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { PatientsFacadeService } from '../../patients/services/patients.facade.service';

@Component({
  selector: 'app-panel',
  standalone: true,
  imports: [CommonModule, ScrollingModule, PatientCardComponent],
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.scss']
})
export class PanelComponent implements OnInit {
  @Input({ required: true }) department!: Department;
  @ViewChild(CdkVirtualScrollViewport) viewport!: CdkVirtualScrollViewport;

  @Input() selectedIds: number[] = [];
  @Output() selectionChanged = new EventEmitter<number>();

  patients: () => Patient[];


  patientCount = 0;

  departmentClassMap: Record<Department, string> = {
    Emergency: 'dept-Emergency',
    ICU: 'dept-ICU',
    'General Ward': 'dept-GeneralWard',
    Outpatient: 'dept-Outpatient',
    Radiology: 'dept-Radiology'
  };

  constructor(private facade: PatientsFacadeService) {
    this.patients = () => [];

    this.patientCount = this.patients().length;
    effect(() => {
      this.patientCount = this.patients().length;
    });
  }

  ngOnInit() {
    this.patients = this.facade.patientsByDepartment(this.department);

    this.facade.loadPatientsByDepartment(this.department, 0, 20);
  }

  onToggleSelection(patientId: number) {
    this.selectionChanged.emit(patientId);
  }

  loadMore() {
    const totalLoaded = this.patients().length;
    const totalAvailable = this.facade.totalByDepartment(this.department);

    if (totalLoaded < totalAvailable) {
      this.facade.loadPatientsByDepartment(this.department, totalLoaded, 20);
    }
  }
}