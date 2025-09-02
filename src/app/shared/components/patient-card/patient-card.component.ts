import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './patient-card.component.html',
  styleUrl: './patient-card.component.scss'
})
export class PatientCardComponent{
  @Input({required: true}) patient!: Patient;
  @Input() selected = false;
  @Output() toggleSelection = new EventEmitter<number>();

}
