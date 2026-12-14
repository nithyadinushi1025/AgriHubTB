
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Officer")]
    public class RecommendationController : ControllerBase
    {
        private readonly OfficerDbContext _context;

        public RecommendationController(
            OfficerDbContext context)
        {
            _context = context;
        }

        private int OfficerId =>
            int.Parse(User.FindFirstValue(
                ClaimTypes.NameIdentifier)!);

        // GET: api/Recommendation
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var recommendations =
                await _context.Recommendations
                .AsNoTracking()
                .Where(r => r.OfficerId == OfficerId)
                .ToListAsync();

            return Ok(recommendations);
        }

        // POST: api/Recommendation
        [HttpPost]
        public async Task<IActionResult> Create(
            RecommendationDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.CropName) ||
                string.IsNullOrWhiteSpace(dto.RecommendationText))
                return BadRequest("Please enter all required fields.");

            var recommendation = new Recommendation
            {
                OfficerId = OfficerId,
                CropName = dto.CropName,
                RecommendationText = dto.RecommendationText,
                Region = dto.Region,
                CreatedAt = DateTime.UtcNow
            };

            _context.Recommendations.Add(recommendation);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Recommendation added successfully.",
                data = recommendation
            });
        }

        // DELETE: api/Recommendation/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var recommendation =
                await _context.Recommendations
                .FirstOrDefaultAsync(r =>
                    r.RecommendationId == id &&
                    r.OfficerId == OfficerId);

            if (recommendation == null)
                return NotFound();

            _context.Recommendations.Remove(recommendation);

            await _context.SaveChangesAsync();

            return Ok("Recommendation deleted successfully.");
        }
    }
}
