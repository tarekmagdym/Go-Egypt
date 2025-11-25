using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Models
{
    public class Booking
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int AttractionId { get; set; }
        
        [ForeignKey("AttractionId")]
        public Attraction Attraction { get; set; }

        [Required]
        public string UserId { get; set; } // Assuming IdentityUser with string Id

        public DateTime BookingDate { get; set; } = DateTime.UtcNow;

        public DateTime VisitDate { get; set; }

        public int NumberOfTickets { get; set; }

        public decimal TotalPrice { get; set; }

        public string Status { get; set; } = "Pending"; // Pending, Confirmed, Cancelled
    }
}
