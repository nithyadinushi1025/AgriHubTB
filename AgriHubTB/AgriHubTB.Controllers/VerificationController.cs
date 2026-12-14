
using AgriHubTB.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using AgriHubTB.DTOs;
using System.Security.Claims;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Officer")]
    public class VerificationController : ControllerBase
    {
        private readonly IVerificationService _service;

        public VerificationController(
            IVerificationService service)
        {
            _service = service;
        }

        private int OfficerId =>
            int.Parse(User.FindFirstValue(
                ClaimTypes.NameIdentifier)!);

        // GET: api/Verification
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var records = await _service.GetAllVerifications();

            return Ok(records);
        }

        // GET: api/Verification/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var record =
                await _service.GetVerificationById(id);

            if (record == null)
                return NotFound("Verification not found.");

            if (record.OfficerId != OfficerId)
                return Forbid();

            return Ok(record);
        }

        // POST: api/Verification
        [HttpPost]
        public async Task<IActionResult> Create(
            VerificationDto dto)
        {
            if (dto.RequestId <= 0)
                return BadRequest("Invalid request ID.");

            var record = await _service.CreateVerification(
                dto, OfficerId);

            return CreatedAtAction(
                nameof(GetById),
                new { id = record.VerificationId },
                record);
        }

        // PUT: api/Verification/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id, VerificationDto dto)
        {
            try
            {
                var record = await _service.UpdateDecision(
                    id, dto, OfficerId);

                if (record == null)
                    return NotFound("Verification not found.");

                return Ok(new
                {
                    message = "Verification updated successfully.",
                    data = record
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(ex.Message);
            }
        }
    }
}
