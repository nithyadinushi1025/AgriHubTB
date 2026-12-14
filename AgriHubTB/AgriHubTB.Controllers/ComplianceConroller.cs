
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using AgriHubTB.Data;
using AgriHubTB.Models;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Officer")]
    public class ComplianceController : ControllerBase
    {
        private readonly OfficerDbContext _context;

        public ComplianceController(OfficerDbContext context)
        {
            _context = context;
        }

        private int OfficerId =>
            int.Parse(User.FindFirstValue(
                ClaimTypes.NameIdentifier)!);

        // GET: api/Compliance
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var records = await _context.ComplianceRecords
                .AsNoTracking()
                .Where(c => c.OfficerId == OfficerId)
                .ToListAsync();

            return Ok(records);
        }

        // POST: api/Compliance
        [HttpPost]
        public async Task<IActionResult> Create(
            ComplianceRecord record)
        {
            if (record.RequestId <= 0 ||
                string.IsNullOrWhiteSpace(record.ComplianceType))
                return BadRequest("Invalid compliance information.");

            record.ComplianceId = 0;
            record.OfficerId = OfficerId;
            record.CreatedAt = DateTime.UtcNow;

            _context.ComplianceRecords.Add(record);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Compliance record created.",
                data = record
            });
        }

        // PUT: api/Compliance/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id, ComplianceRecord input)
        {
            var record = await _context.ComplianceRecords
                .FirstOrDefaultAsync(c =>
                    c.ComplianceId == id &&
                    c.OfficerId == OfficerId);

            if (record == null)
                return NotFound();

            if (input.Status != "Compliant" &&
                input.Status != "Non-Compliant" &&
                input.Status != "Pending")
                return BadRequest("Invalid compliance status.");

            record.Status = input.Status;
            record.Remarks = input.Remarks;

            await _context.SaveChangesAsync();

            return Ok(record);
        }
    }
}
