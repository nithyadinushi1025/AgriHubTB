
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AgriHubTB.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuotationController : ControllerBase
    {
        private readonly AgriConnectDbContext _context;

        public QuotationController(AgriConnectDbContext context)
        {
            _context = context;
        }

        // GET: api/Quotation
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Quotation>>> GetAllQuotations()
        {
            var quotations = await _context.Quotations.ToListAsync();

            return Ok(quotations);
        }

        // GET: api/Quotation/supplier/2
        [HttpGet("supplier/{supplierId:int}")]
        public async Task<ActionResult<IEnumerable<Quotation>>> GetSupplierQuotations(int supplierId)
        {
            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == supplierId);

            if (!supplierExists)
            {
                return NotFound("Supplier not found.");
            }

            var quotations = await _context.Quotations
                .Where(q => q.SupplierId == supplierId)
                .ToListAsync();

            return Ok(quotations);
        }

        // GET: api/Quotation/1
        [HttpGet("{id:int}")]
        public async Task<ActionResult<Quotation>> GetQuotationById(int id)
        {
            var quotation = await _context.Quotations.FindAsync(id);

            if (quotation == null)
            {
                return NotFound("Quotation not found.");
            }

            return Ok(quotation);
        }

        // POST: api/Quotation/2
        [HttpPost("{supplierId:int}")]
        public async Task<IActionResult> SubmitQuotation(
            int supplierId, CreateQuotationDto dto)
        {
            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == supplierId);

            if (!supplierExists)
            {
                return NotFound("Supplier not found.");
            }

            var request = await _context.SupplyRequests
                .FirstOrDefaultAsync(r => r.RequestId == dto.RequestId);

            if (request == null)
            {
                return NotFound("Farmer supply request not found.");
            }

            if (request.Status != "Open")
            {
                return BadRequest("This request is not open for quotations.");
            }

            if (!request.ItemName.Equals(
                dto.ItemName, StringComparison.OrdinalIgnoreCase))
            {
                return BadRequest("The item does not match the farmer's request.");
            }

            if (dto.OfferedQuantity > request.RequestedQuantity)
            {
                return BadRequest("Offered quantity cannot exceed requested quantity.");
            }

            if (dto.EstimatedDeliveryDate.Date < DateTime.UtcNow.Date)
            {
                return BadRequest("Delivery date cannot be in the past.");
            }

            var inventory = await _context.InventoryItems
                .FirstOrDefaultAsync(i =>
                    i.SupplierId == supplierId &&
                    i.ItemName.ToLower() == dto.ItemName.ToLower() &&
                    i.IsAvailable);

            if (inventory == null)
            {
                return BadRequest("This product is not available in supplier inventory.");
            }

            if (inventory.AvailableQuantity < dto.OfferedQuantity)
            {
                return BadRequest("Insufficient stock available.");
            }

            var alreadySubmitted = await _context.Quotations
                .AnyAsync(q =>
                    q.SupplierId == supplierId &&
                    q.RequestId == dto.RequestId);

            if (alreadySubmitted)
            {
                return Conflict("You have already submitted a quotation for this request.");
            }

            decimal totalPrice = dto.OfferedQuantity * dto.UnitPrice;

            var quotation = new Quotation
            {
                SupplierId = supplierId,
                RequestId = dto.RequestId,
                ItemName = dto.ItemName,
                OfferedQuantity = dto.OfferedQuantity,
                UnitPrice = dto.UnitPrice,
                TotalPrice = totalPrice,
                EstimatedDeliveryDate = dto.EstimatedDeliveryDate,
                Status = "Pending",
                SubmittedDate = DateTime.UtcNow
            };

            _context.Quotations.Add(quotation);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetQuotationById),
                new { id = quotation.QuotationId },
                new
                {
                    Message = "Quotation submitted successfully.",
                    Quotation = quotation
                });
        }

        // PUT: api/Quotation/1
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateQuotation(
            int id, UpdateQuotationDto dto)
        {
            var quotation = await _context.Quotations.FindAsync(id);

            if (quotation == null)
            {
                return NotFound("Quotation not found.");
            }

            if (quotation.Status != "Pending")
            {
                return BadRequest("Only pending quotations can be updated.");
            }

            if (dto.EstimatedDeliveryDate.Date < DateTime.UtcNow.Date)
            {
                return BadRequest("Delivery date cannot be in the past.");
            }

            var request = await _context.SupplyRequests
                .FindAsync(quotation.RequestId);

            if (request == null)
            {
                return NotFound("Supply request not found.");
            }

            if (dto.OfferedQuantity > request.RequestedQuantity)
            {
                return BadRequest("Offered quantity cannot exceed requested quantity.");
            }

            var inventory = await _context.InventoryItems
                .FirstOrDefaultAsync(i =>
                    i.SupplierId == quotation.SupplierId &&
                    i.ItemName.ToLower() == quotation.ItemName.ToLower() &&
                    i.IsAvailable);

            if (inventory == null)
            {
                return BadRequest("Product not found in supplier inventory.");
            }

            if (inventory.AvailableQuantity < dto.OfferedQuantity)
            {
                return BadRequest("Insufficient stock available.");
            }

            quotation.OfferedQuantity = dto.OfferedQuantity;
            quotation.UnitPrice = dto.UnitPrice;
            quotation.TotalPrice =
                dto.OfferedQuantity * dto.UnitPrice;
            quotation.EstimatedDeliveryDate =
                dto.EstimatedDeliveryDate;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Quotation updated successfully.",
                Quotation = quotation
            });
        }
    }
}
