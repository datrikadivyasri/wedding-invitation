
import { Component } from '@angular/core';
import { WeddingService } from '../../services/wedding.service';

@Component({
  selector: 'app-reception',
  templateUrl: './reception.component.html',
  styleUrls: ['./reception.component.css']
})
export class ReceptionComponent {

  constructor(public weddingService: WeddingService) {}

  get mapsUrl(): string {
    const venue = this.weddingService.reception.venue;

    return 'https://www.google.com/maps/search/?api=1&query='
      + encodeURIComponent(venue);
  }
}
