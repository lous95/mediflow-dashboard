import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  text: string;
  classname: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  toasts = signal<ToastMessage[]>([]);

  show(text: string, classname = 'bg-danger text-white') {
    this.toasts.update((list) => [...list, { text, classname }]);
  }

  remove(toast: ToastMessage) {
    this.toasts.update((list) => list.filter(t => t !== toast));
  }
}
