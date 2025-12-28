import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';

import { ArtworkListItem } from '../../core/services/aic-api.service';

@Component({
  selector: 'app-base-grid',
  standalone: true,
  imports: [MatTableModule],
  templateUrl: './base-grid.html',
  styleUrl: './base-grid.scss',
})
export class BaseGridComponent {
  @Input({ required: true }) items: ArtworkListItem[] = [];

  displayedColumns: string[] = ['title', 'artist'];
  constructor(private router: Router) {}

  goToDetail(id: number) {
    this.router.navigate(['/detail', id]);
  }
}
