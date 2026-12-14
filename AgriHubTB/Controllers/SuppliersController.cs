
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AgriHubTB.Controllers;

[Authorize(Roles = "Supplier")]
[ApiController]
[Route("api/suppliers/{supplierId:int}")]
public class SuppliersController : ControllerBase
{
    private readonly FarmerDbContext _context;

    public SuppliersController(FarmerDbContext context)
    {
        _context = context;
    }

    // Verify Supplier profile ownership
    private async Task<bool> OwnsSupplierAsync(int supplierId)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return false;

        return await _context.Suppliers.AnyAsync(s =>
            s.Id == supplierId &&
            s.AuthUserId == userId);
    }

    // GET: api/suppliers/1/available-requests
    [HttpGet("available-requests")]
    public async Task<IActionResult> GetAvailableRequests(int supplierId)
    {
        if (!await OwnsSupplierAsync(supplierId))
            return Forbid();

        var requests = await _context.SupplyRequests
            .Where(r =>
                r.Status == "Pending" &&
                !_context.Quotations.Any(q =>
                    q.SupplierId == supplierId &&
                    q.SupplyRequestId == r.Id))
            .Select(r => new
            {
                r.Id,
                r.FarmerId,
                FarmerName = r.Farmer!.FullName,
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

    // GET: api/suppliers/1/available-requests/1
    [HttpGet("available-requests/{requestId:int}")]
    public async Task<IActionResult> GetRequestDetails(
        int supplierId,
        int requestId)
    {
        if (!await OwnsSupplierAsync(supplierId))
            return Forbid();

        var request = await _context.SupplyRequests
            .Where(r => r.Id == requestId && r.Status == "Pending")
            .Select(r => new
            {
                r.Id,
                r.FarmerId,
                FarmerName = r.Farmer!.FullName,
                r.ItemName,
                r.Quantity,
                r.Unit,
                r.DeliveryLocation,
                r.PreferredDate,
                r.Status,
                r.CreatedAt
            })
            .FirstOrDefaultAsync();

        if (request == null)
        {
            return NotFound(new
            {
                message = "Available supply request not found."
            });
        }

        return Ok(request);
    }

    // GET: api/suppliers/1/quotations
    [HttpGet("quotations")]
    public async Task<IActionResult> GetQuotations(int supplierId)
    {
        if (!await OwnsSupplierAsync(supplierId))
            return Forbid();

        var quotations = await _context.Quotations
            .Where(q => q.SupplierId == supplierId)
            .Select(q => new
            {
                q.Id,
                q.SupplierId,
                q.SupplyRequestId,
                ItemName = q.SupplyRequest!.ItemName,
                Quantity = q.SupplyRequest!.Quantity,
                Unit = q.SupplyRequest!.Unit,
                q.UnitPrice,
                q.DeliveryFee,
                q.Message,
                q.Status,
                q.CreatedAt
            })
            .ToListAsync();

        return Ok(quotations);
    }

    // POST: api/suppliers/1/quotations
    [HttpPost("quotations/{requestId:int}")]
    public async Task<IActionResult> CreateQuotation(
        int supplierId,
        int requestId,
        CreateQuotationDto dto)
    {
        if (!await OwnsSupplierAsync(supplierId))
            return Forbid();

        var request = await _context.SupplyRequests
            .FirstOrDefaultAsync(r =>
                r.Id == requestId &&
                r.Status == "Pending");

        if (request == null)
        {
            return NotFound(new
            {
                message = "Available supply request not found."
            });
        }

        var alreadySubmitted = await _context.Quotations.AnyAsync(q =>
            q.SupplierId == supplierId &&
            q.SupplyRequestId == requestId);

        if (alreadySubmitted)
        {
            return Conflict(new
            {
                message = "You have already submitted a quotation for this request."
            });
        }

        var quotation = new Quotation
        {
            SupplierId = supplierId,
            SupplyRequestId = requestId,
            UnitPrice = dto.UnitPrice,
            DeliveryFee = dto.DeliveryFee,
            Message = dto.Message,
            Status = "Pending"
        };

        _context.Quotations.Add(quotation);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Quotation submitted successfully.",
            quotation.Id,
            quotation.SupplierId,
            quotation.SupplyRequestId,
            quotation.UnitPrice,
            quotation.DeliveryFee,
            quotation.Message,
            quotation.Status,
            quotation.CreatedAt
        });
    }

    // DELETE: api/suppliers/1/quotations/1
    [HttpDelete("quotations/{quotationId:int}")]
    public async Task<IActionResult> DeleteQuotation(
        int supplierId,
        int quotationId)
    {
        if (!await OwnsSupplierAsync(supplierId))
            return Forbid();

        var quotation = await _context.Quotations
            .FirstOrDefaultAsync(q =>
                q.Id == quotationId &&
                q.SupplierId == supplierId);

        if (quotation == null)
        {
            return NotFound(new
            {
                message = "Quotation not found."
            });
        }

        if (quotation.Status != "Pending")
        {
            return BadRequest(new
            {
                message = "Only pending quotations can be withdrawn."
            });
        }

        _context.Quotations.Remove(quotation);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Quotation withdrawn successfully."
        });
    }
}
