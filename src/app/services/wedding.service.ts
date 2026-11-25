import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WeddingService {

  groomName = 'Sai Charan';
  brideName = 'Dharani';

  get coupleNames(): string {
    return `${this.groomName} ❤️ ${this.brideName}`;
  }

  wedding = {
    title: 'Wedding Ceremony',
    date: '13 December, 2026',
    time: '9:01 AM',
    venue: 'Sri Rama Gardens, Armoor Road, Nizamabad.',
    dateISO: '2026-12-13T09:00:00'
  };

  reception = {
    title: 'Wedding Reception',
    date: '15 December, 2026',
    time: '07:00 PM onwards',
    venue: 'Sri Laxmi Kalyanamandapam, Armoor Road, Nizamabad.',
  };

  teluguMessage = 'Your gracious presence and blessings will make our celebration truly special.';
}
