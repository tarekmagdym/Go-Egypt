using System;

namespace Shared.Bookings
{
    public class BookingDto
    {
        public int Id { get; set; }
        public int AttractionId { get; set; }
        public string AttractionName { get; set; }
        public string UserId { get; set; }
        public DateTime BookingDate { get; set; }
        public DateTime VisitDate { get; set; }
        public int NumberOfTickets { get; set; }
        public decimal TotalPrice { get; set; }
        public string Status { get; set; }
    }

    public class CreateBookingDto
    {
        public int AttractionId { get; set; }
        public DateTime VisitDate { get; set; }
        public int NumberOfTickets { get; set; }
    }
}
