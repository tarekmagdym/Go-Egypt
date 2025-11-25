using Microsoft.AspNetCore.Mvc;
using ServicesAbstraction;
using Shared.Bookings;
using System.Threading.Tasks;
using System.Security.Claims;

namespace Presentation.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingController : ControllerBase
    {
        private readonly IServiceManager _serviceManager;

        public BookingController(IServiceManager serviceManager)
        {
            _serviceManager = serviceManager;
        }

        [HttpPost]
        public async Task<ActionResult<BookingDto>> CreateBooking([FromBody] CreateBookingDto bookingDto)
        {
            // Assuming we have a way to get the current user ID, e.g., from claims
            // For now, we might need to pass it or extract it if auth is set up
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId))
            {
                 // Fallback for testing if no auth yet, or return Unauthorized
                 // return Unauthorized();
                 // For simplicity as requested "simplest way", let's assume it's passed or mocked if null
                 userId = "test-user-id"; 
            }

            var booking = await _serviceManager.BookingService.CreateBookingAsync(userId, bookingDto);
            return Ok(booking);
        }

        [HttpGet("user")]
        public async Task<ActionResult<IEnumerable<BookingDto>>> GetUserBookings()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "test-user-id";
            var bookings = await _serviceManager.BookingService.GetUserBookingsAsync(userId);
            return Ok(bookings);
        }
    }
}
