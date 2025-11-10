import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {

  location = inject(Location);

  goBack() {
    this.location.back();
  }
}
