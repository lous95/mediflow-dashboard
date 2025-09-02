import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1200">
      <div *ngFor="let toast of toastService.toasts()" 
           class="toast show align-items-center text-white border-0 {{ toast.classname }} mb-2" role="alert">
        <div class="d-flex">
          <div class="toast-body">
            {{ toast.text }}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" 
                  aria-label="Close" 
                  (click)="toastService.remove(toast)">
          </button>
        </div>
      </div>
    </div>
  `
})
export class ToastContainerComponent {
  constructor(public toastService: ToastService) {}
}