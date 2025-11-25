using Shared.Bookings;
using System.Threading.Tasks;

namespace ServicesAbstraction
{
    public interface IBookingService
    {
        Task<BookingDto> CreateBookingAsync(string userId, CreateBookingDto bookingDto);
        Task<IEnumerable<BookingDto>> GetUserBookingsAsync(string userId);
    }
}
