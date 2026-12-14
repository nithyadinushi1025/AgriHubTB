using AgriHubTB.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Officer")]
    public class DashboardController : ControllerBase
    {
        private readonly OfficerDbContext _context;

        public DashboardController(OfficerDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            int officerId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var dashboard = new
            {
                TotalVerifications = await _context.Verifications
                    .CountAsync(v => v.OfficerId == officerId),

                PendingVerifications = await _context.Verifications
                    .CountAsync(v => v.OfficerId == officerId
                        && v.Decision == "Pending"),

                ApprovedVerifications = await _context.Verifications
                    .CountAsync(v => v.OfficerId == officerId
                        && v.Decision == "Approved"),

                RejectedVerifications = await _context.Verifications
                    .CountAsync(v => v.OfficerId == officerId
                        && v.Decision == "Rejected"),

                TotalComplianceRecords = await _context.ComplianceRecords
                    .CountAsync(c => c.OfficerId == officerId),

                TotalRecommendations = await _context.Recommendations
                    .CountAsync(r => r.OfficerId == officerId)
            };

            return Ok(dashboard);
        } 
    }
}