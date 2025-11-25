using Domain.Contracts;
using Domain.Models;
using ServicesAbstraction;
using Shared.Bookings;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Services
{
    public class BookingService : IBookingService
    {
        private readonly IUnitOfWork _unitOfWork;

        public BookingService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<BookingDto> CreateBookingAsync(string userId, CreateBookingDto bookingDto)
        {
            var attractionRepo = _unitOfWork.GetRepository<Attraction, int>();
            var attraction = await attractionRepo.GetByIdAppDbAsync(bookingDto.AttractionId);
            
            if (attraction == null)
            {
                throw new Exception("Attraction not found");
            }

            if (bookingDto.NumberOfTickets <= 0)
            {
                throw new Exception("Number of tickets must be greater than 0");
            }

            var booking = new Booking
            {
                UserId = userId,
                AttractionId = bookingDto.AttractionId,
                VisitDate = bookingDto.VisitDate,
                NumberOfTickets = bookingDto.NumberOfTickets,
                TotalPrice = bookingDto.NumberOfTickets * attraction.Price, 
                Status = "Confirmed"
            };

            var bookingRepo = _unitOfWork.GetRepository<Booking, int>();
            bookingRepo.AddAppDb(booking);
            await _unitOfWork.SaveChangesAppDb();

            return new BookingDto
            {
                Id = booking.Id,
                AttractionId = booking.AttractionId,
                AttractionName = attraction.Name,
                UserId = booking.UserId,
                BookingDate = booking.BookingDate,
                VisitDate = booking.VisitDate,
                NumberOfTickets = booking.NumberOfTickets,
                TotalPrice = booking.TotalPrice,
                Status = booking.Status
            };
        }

        public async Task<IEnumerable<BookingDto>> GetUserBookingsAsync(string userId)
        {
            var bookingRepo = _unitOfWork.GetRepository<Booking, int>();
            var bookings = await bookingRepo.GetAllAppDbAsync()
                .Include(b => b.Attraction)
                .Where(b => b.UserId == userId)
                .OrderByDescending(b => b.BookingDate)
                .ToListAsync();

            return bookings.Select(b => new BookingDto
            {
                Id = b.Id,
                AttractionId = b.AttractionId,
                AttractionName = b.Attraction.Name,
                UserId = b.UserId,
                BookingDate = b.BookingDate,
                VisitDate = b.VisitDate,
                NumberOfTickets = b.NumberOfTickets,
                TotalPrice = b.TotalPrice,
                Status = b.Status
            });
        }
    }
}
