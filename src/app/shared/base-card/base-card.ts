import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { AicApiService, ArtworkListItem } from '../../core/services/aic-api.service';

@Component({
  selector: 'app-base-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './base-card.html',
  styleUrl: './base-card.scss',
})
export class BaseCardComponent {
  @Input({ required: true }) item!: ArtworkListItem;

  get imageUrl(): string | null {
    return this.api.getImageUrl(this.item.image_id, 400);
  }

  constructor(private router: Router, private api: AicApiService) {}

  goToDetail() {
    this.router.navigate(['/detail', this.item.id]);
  }
}
