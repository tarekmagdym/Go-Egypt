import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreateReviewDto {
    attractionId: number;
    rating: number;
    comment: string;
}

export interface ReviewDto {
    id: number;
    attractionId: number;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: string;
}

@Injectable({
    providedIn: 'root'
})
export class ReviewService {
    private http = inject(HttpClient);
    private apiUrl = 'https://localhost:7212/api/Review';

    createReview(review: CreateReviewDto): Observable<ReviewDto> {
        return this.http.post<ReviewDto>(this.apiUrl, review);
    }

    getAttractionReviews(attractionId: number): Observable<ReviewDto[]> {
        return this.http.get<ReviewDto[]>(`${this.apiUrl}/attraction/${attractionId}`);
    }
}
