import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { BaseCardComponent } from '../../shared/base-card/base-card';
import { BaseGridComponent } from '../../shared/base-grid/base-grid';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { trigger, transition, style, animate } from '@angular/animations';
import { AicApiService, ArtworkListItem } from '../../core/services/aic-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatCardModule, MatProgressSpinnerModule, MatTableModule, BaseCardComponent, BaseGridComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  animations: [
    trigger('fadeSlideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(8px)' }),
        animate('220ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class HomeComponent implements OnInit {
  loading = true;
  viewMode: 'cards' | 'table' = 'cards';
  artworks: ArtworkListItem[] = [];

  displayedColumns = ['title', 'artist'];

  constructor(private api: AicApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.getArtworks(1, 12).subscribe({
      next: (data) => { this.artworks = data; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  img(imageId?: string) { return this.api.getImageUrl(imageId); }

  goToDetail(id: number) {
    this.router.navigate(['/detail', id]);
  }
}
