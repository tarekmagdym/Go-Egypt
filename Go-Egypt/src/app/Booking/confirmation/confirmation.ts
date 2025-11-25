import { Component, OnInit, inject } from '@angular/core';
import { Booking, TravelPackage, TravelerInfo, TripDetails, PaymentInfo } from '../booking';
import { CommonModule } from '@angular/common';
import { Stepper } from '../stepper/stepper';
import { Router } from '@angular/router';
import { BookingService, CreateBookingDto } from '../../services/booking.service';

@Component({
  selector: 'app-confirmation',
  imports: [CommonModule, Stepper],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation implements OnInit {

  selectedPackage: TravelPackage | null = null;
  travelerInfo: TravelerInfo | null = null;
  tripDetails: TripDetails | null = null;
  paymentInfo: PaymentInfo | null = null;

  private apiBookingService = inject(BookingService);

  constructor(private bookingService: Booking, private router: Router) { }

  ngOnInit(): void {
    this.selectedPackage = this.bookingService.getSelectedPackage();
    this.travelerInfo = this.bookingService.getTravelerInfo();
    this.tripDetails = this.bookingService.getTripDetails();
    this.paymentInfo = this.bookingService.getPaymentInfo();
  }

  getCardStars(): string {
    return '**** **** **** ';
  }

  onConfirm(): void {
    // Save booking to backend
    if (this.selectedPackage && this.tripDetails) {
      const bookingData: CreateBookingDto = {
        attractionId: this.selectedPackage.id,
        visitDate: this.tripDetails.startDate,
        numberOfTickets: this.tripDetails.numberOfTravelers
      };

      this.apiBookingService.createBooking(bookingData).subscribe({
        next: (response) => {
          console.log('Booking created successfully:', response);
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error creating booking:', error);
          // Still navigate on error for demo purposes
          this.router.navigate(['/']);
        }
      });
    } else {
      this.router.navigate(['/']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}