import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface ArtworkListItem {
    id: number;
    title: string;
    artist_title?: string;
    image_id?: string;
}

export interface ArtworkDetail extends ArtworkListItem {
    date_display?: string;
    place_of_origin?: string;
    medium_display?: string;
    dimensions?: string;
    credit_line?: string;
}

@Injectable({ providedIn: 'root' })
export class AicApiService {
    private readonly baseUrl = 'https://api.artic.edu/api/v1';

    constructor(private http: HttpClient) {}

    getArtworks(page = 1, limit = 12): Observable<ArtworkListItem[]> {
        const fields = 'id,title,artist_title,image_id';
        const url = `${this.baseUrl}/artworks?page=${page}&limit=${limit}&fields=${fields}`;
        return this.http.get<any>(url).pipe(map(res => res.data as ArtworkListItem[]));
    }

    getArtworkDetail(id: number): Observable<ArtworkDetail> {
        const fields = 'id,title,artist_title,image_id,date_display,place_of_origin,medium_display,dimensions,credit_line';
        const url = `${this.baseUrl}/artworks/${id}?fields=${fields}`;
        return this.http.get<any>(url).pipe(map(res => res.data as ArtworkDetail));
    }

    getImageUrl(imageId?: string, width = 400): string | null {
    if (!imageId) return null;
    return `https://www.artic.edu/iiif/2/${imageId}/full/${width},/0/default.jpg`;
    }
}