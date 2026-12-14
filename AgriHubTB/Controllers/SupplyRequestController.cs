
using AgriHubTB.Data;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AgriHubTB.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SupplyRequestController : ControllerBase
    {
        private readonly AgriConnectDbContext _context;

        public SupplyRequestController(AgriConnectDbContext context)
        {
            _context = context;
        }

        // GET: api/SupplyRequest
        // View all supply requests
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SupplyRequest>>> GetAllRequests()
        {
            var requests = await _context.SupplyRequests.ToListAsync();

            return Ok(requests);
        }

        // GET: api/SupplyRequest/1
        // View a supply request by ID
        [HttpGet("{id:int}")]
        public async Task<ActionResult<SupplyRequest>> GetRequestById(int id)
        {
            var request = await _context.SupplyRequests
                .FindAsync(id);

            if (request == null)
            {
                return NotFound("Supply request not found.");
            }

            return Ok(request);
        }

        // GET: api/SupplyRequest/open
        // View all open requests
        [HttpGet("open")]
        public async Task<ActionResult<IEnumerable<SupplyRequest>>> GetOpenRequests()
        {
            var requests = await _context.SupplyRequests
                .Where(r => r.Status == "Open")
                .ToListAsync();

            return Ok(requests);
        }

        // GET: api/SupplyRequest/status/Approved
        // Filter requests by status
        [HttpGet("status/{status}")]
        public async Task<ActionResult<IEnumerable<SupplyRequest>>> GetRequestsByStatus(string status)
        {
            var requests = await _context.SupplyRequests
                .Where(r => r.Status.ToLower() == status.ToLower())
                .ToListAsync();

            return Ok(requests);
        }
    }
}
