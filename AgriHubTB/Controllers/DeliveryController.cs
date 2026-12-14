
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AgriHubTB.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DeliveryController : ControllerBase
    {
        private readonly AgriConnectDbContext _context;

        public DeliveryController(AgriConnectDbContext context)
        {
            _context = context;
        }

        // GET: api/Delivery
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Delivery>>> GetAllDeliveries()
        {
            var deliveries = await _context.Deliveries.ToListAsync();

            return Ok(deliveries);
        }

        // GET: api/Delivery/1
        [HttpGet("{id:int}")]
        public async Task<ActionResult<Delivery>> GetDeliveryById(int id)
        {
            var delivery = await _context.Deliveries.FindAsync(id);

            if (delivery == null)
            {
                return NotFound("Delivery not found.");
            }

            return Ok(delivery);
        }

        // GET: api/Delivery/supplier/2
        [HttpGet("supplier/{supplierId:int}")]
        public async Task<ActionResult<IEnumerable<Delivery>>> GetSupplierDeliveries(
            int supplierId)
        {
            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == supplierId);

            if (!supplierExists)
            {
                return NotFound("Supplier not found.");
            }

            var deliveries = await _context.Deliveries
                .Where(d => d.SupplierId == supplierId)
                .ToListAsync();

            return Ok(deliveries);
        }

        // POST: api/Delivery
        [HttpPost]
        public async Task<IActionResult> CreateDelivery(CreateDeliveryDto dto)
        {
            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == dto.SupplierId);

            if (!supplierExists)
            {
                return NotFound("Supplier not found.");
            }

            if (dto.ExpectedDeliveryDate.Date < DateTime.UtcNow.Date)
            {
                return BadRequest(
                    "Expected delivery date cannot be in the past.");
            }

            var delivery = new Delivery
            {
                SupplierId = dto.SupplierId,
                OrderId = dto.OrderId,
                DeliveryAddress = dto.DeliveryAddress,
                ExpectedDeliveryDate = dto.ExpectedDeliveryDate,
                ActualDeliveryDate = null,
                DeliveryStatus = "Preparing",
                Remarks = dto.Remarks
            };

            _context.Deliveries.Add(delivery);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetDeliveryById),
                new { id = delivery.DeliveryId },
                delivery
            );
        }

        // PUT: api/Delivery/1
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateDelivery(
            int id, UpdateDeliveryDto dto)
        {
            var delivery = await _context.Deliveries.FindAsync(id);

            if (delivery == null)
            {
                return NotFound("Delivery not found.");
            }

            if (delivery.DeliveryStatus == "Cancelled" ||
                delivery.DeliveryStatus == "Delivered")
            {
                return BadRequest(
                    "This delivery can no longer be updated.");
            }

            if (dto.DeliveryStatus == "Delivered")
            {
                if (dto.ActualDeliveryDate == null)
                {
                    return BadRequest(
                        "Actual delivery date is required when marking as delivered.");
                }

                if (dto.ActualDeliveryDate.Value.Date >
                    DateTime.UtcNow.Date)
                {
                    return BadRequest(
                        "Actual delivery date cannot be in the future.");
                }

                delivery.ActualDeliveryDate = dto.ActualDeliveryDate;
            }
            else
            {
                delivery.ActualDeliveryDate = null;
            }

            delivery.DeliveryStatus = dto.DeliveryStatus;
            delivery.Remarks = dto.Remarks;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Delivery updated successfully.",
                Delivery = delivery
            });
        }
    }
}
 