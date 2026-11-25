
import { Component } from '@angular/core';
import { WeddingService } from '../../services/wedding.service';

@Component({
  selector: 'app-wedding-invitation',
  templateUrl: './wedding-invitation.component.html',
  styleUrls: ['./wedding-invitation.component.css']
})
export class WeddingInvitationComponent {

  constructor(public weddingService: WeddingService) {}

  get weddingMapsUrl(): string {
    const venue = this.weddingService.wedding.venue;

    return 'https://www.google.com/maps/search/?api=1&query='
      + encodeURIComponent(venue);
  }
}
