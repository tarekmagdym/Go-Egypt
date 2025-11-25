import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreateBookingDto {
    attractionId: number;
    visitDate: string;
    numberOfTickets: number;
}

export interface BookingDto {
    id: number;
    attractionId: number;
    attractionName: string;
    userId: string;
    bookingDate: string;
    visitDate: string;
    numberOfTickets: number;
    totalPrice: number;
    status: string;
}

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private http = inject(HttpClient);
    private apiUrl = 'https://localhost:7212/api/Booking';

    createBooking(booking: CreateBookingDto): Observable<BookingDto> {
        return this.http.post<BookingDto>(this.apiUrl, booking);
    }

    getUserBookings(): Observable<BookingDto[]> {
        return this.http.get<BookingDto[]>(`${this.apiUrl}/user`);
    }
}
