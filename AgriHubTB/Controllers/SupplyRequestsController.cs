
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AgriHubTB.Controllers;

[Authorize]
[ApiController]
[Route("api/farmers/{farmerId:int}/supply-requests")]
public class SupplyRequestsController : ControllerBase
{
    private readonly FarmerDbContext _context;

    public SupplyRequestsController(FarmerDbContext context)
    {
        _context = context;
    }

    // Verify that the logged-in user owns this farmer account
    private async Task<bool> OwnsFarmerAsync(int farmerId)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
        {
            return false;
        }

        return await _context.Farmers.AnyAsync(f =>
            f.Id == farmerId &&
            f.AuthUserId == userId);
    }

    // GET: api/farmers/1/supply-requests
    [HttpGet]
    public async Task<IActionResult> GetSupplyRequests(int farmerId)
    {
        if (!await OwnsFarmerAsync(farmerId))
        {
            return Forbid();
        }

        var requests = await _context.SupplyRequests
            .Where(r => r.FarmerId == farmerId)
            .Select(r => new
            {
                r.Id,
                r.FarmerId,
                r.ItemName,
                r.Quantity,
                r.Unit,
                r.DeliveryLocation,
                r.PreferredDate,
                r.Status,
                r.CreatedAt
            })
            .ToListAsync();

        return Ok(requests);
    }

    // POST: api/farmers/1/supply-requests
    [HttpPost]
    public async Task<IActionResult> CreateSupplyRequest(
        int farmerId,
        CreateSupplyRequestDto dto)
    {
        if (!await OwnsFarmerAsync(farmerId))
        {
            return Forbid();
        }

        var request = new SupplyRequest
        {
            FarmerId = farmerId,
            ItemName = dto.ItemName,
            Quantity = dto.Quantity,
            Unit = dto.Unit,
            DeliveryLocation = dto.DeliveryLocation,
            PreferredDate = dto.PreferredDate,
            Status = "Pending"
        };

        _context.SupplyRequests.Add(request);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetSupplyRequests),
            new { farmerId },
            new
            {
                request.Id,
                request.FarmerId,
                request.ItemName,
                request.Quantity,
                request.Unit,
                request.DeliveryLocation,
                request.PreferredDate,
                request.Status,
                request.CreatedAt
            });
    }

    // PUT: api/farmers/1/supply-requests/1
    [HttpPut("{requestId:int}")]
    public async Task<IActionResult> UpdateSupplyRequest(
        int farmerId,
        int requestId,
        UpdateSupplyRequestDto dto)
    {
        if (!await OwnsFarmerAsync(farmerId))
        {
            return Forbid();
        }

        var request = await _context.SupplyRequests
            .FirstOrDefaultAsync(r =>
                r.Id == requestId &&
                r.FarmerId == farmerId);

        if (request == null)
        {
            return NotFound(new
            {
                message = "Supply request not found for this farmer."
            });
        }

        request.ItemName = dto.ItemName;
        request.Quantity = dto.Quantity;
        request.Unit = dto.Unit;
        request.DeliveryLocation = dto.DeliveryLocation;
        request.PreferredDate = dto.PreferredDate;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Supply request updated successfully.",
            request.Id,
            request.FarmerId,
            request.ItemName,
            request.Quantity,
            request.Unit,
            request.DeliveryLocation,
            request.PreferredDate,
            request.Status,
            request.CreatedAt
        });
    }

    // PATCH: api/farmers/1/supply-requests/1/status
    [HttpPatch("{requestId:int}/status")]
    public async Task<IActionResult> UpdateSupplyRequestStatus(
        int farmerId,
        int requestId,
        UpdateSupplyRequestStatusDto dto)
    {
        if (!await OwnsFarmerAsync(farmerId))
        {
            return Forbid();
        }

        var request = await _context.SupplyRequests
            .FirstOrDefaultAsync(r =>
                r.Id == requestId &&
                r.FarmerId == farmerId);

        if (request == null)
        {
            return NotFound(new
            {
                message = "Supply request not found for this farmer."
            });
        }

        var allowedStatuses = new[]
        {
            "Pending",
            "Approved",
            "Rejected",
            "Completed"
        };

        if (!allowedStatuses.Contains(
            dto.Status,
            StringComparer.OrdinalIgnoreCase))
        {
            return BadRequest(new
            {
                message = "Invalid status. Allowed values: Pending, Approved, Rejected, Completed."
            });
        }

        request.Status = allowedStatuses.First(
            status => status.Equals(
                dto.Status,
                StringComparison.OrdinalIgnoreCase));

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Supply request status updated successfully.",
            request.Id,
            request.FarmerId,
            request.ItemName,
            request.Status
        });
    }

    // DELETE: api/farmers/1/supply-requests/1
    [HttpDelete("{requestId:int}")]
    public async Task<IActionResult> DeleteSupplyRequest(
        int farmerId,
        int requestId)
    {
        if (!await OwnsFarmerAsync(farmerId))
        {
            return Forbid();
        }

        var request = await _context.SupplyRequests
            .FirstOrDefaultAsync(r =>
                r.Id == requestId &&
                r.FarmerId == farmerId);

        if (request == null)
        {
            return NotFound(new
            {
                message = "Supply request not found for this farmer."
            });
        }

        _context.SupplyRequests.Remove(request);

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Supply request deleted successfully."
        });
    }
}
