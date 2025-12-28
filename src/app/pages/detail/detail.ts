import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Subject, of, map, filter, distinctUntilChanged, switchMap, tap, catchError, finalize, timeout,takeUntil,} from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { AicApiService, ArtworkDetail } from '../../core/services/aic-api.service';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatExpansionModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
})
export class DetailComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  loading = true;
  showAll = false;

  artwork: ArtworkDetail | null = null;
  imageUrl: string | null = null;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private api: AicApiService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map(pm => pm.get('id')),
        filter((v): v is string => !!v),
        map(v => Number(v)),
        filter(id => !Number.isNaN(id)),
        distinctUntilChanged(),

        tap(() => {
          this.loading = true;
          this.errorMsg = '';
          this.showAll = false;
          this.artwork = null;
          this.imageUrl = null;
        }),

        switchMap((id) =>
          this.api.getArtworkDetail(id).pipe(
            timeout(10000),
            tap((data) => {
              console.log('[DETAIL] data ok', data);
              this.artwork = data;
              this.imageUrl = this.api.getImageUrl(data.image_id);
            }),
            catchError((err) => {
              console.error('[DETAIL] API error:', err);
              this.errorMsg = 'Error loading detail. Check DevTools → Network.';
              return of(null);
            }),
            finalize(() => (this.loading = false))
          )
        ),

        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  back() { this.location.back(); }
  toggleDetails() { this.showAll = !this.showAll; }
}
