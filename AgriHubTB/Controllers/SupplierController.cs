using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SupplierController : ControllerBase
    {
        private readonly AgriConnectDbContext _context;

        public SupplierController(AgriConnectDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/Supplier
        // Display all suppliers
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Supplier>>> GetSuppliers()
        {
            var suppliers = await _context.Suppliers.ToListAsync();

            return Ok(suppliers);
        }

        // 2. GET: api/Supplier/5
        // Display one supplier
        [HttpGet("{id}")]
        public async Task<ActionResult<Supplier>> GetSupplierById(int id)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return NotFound("Supplier not found.");
            }

            return Ok(supplier);
        }

        // 3. POST: api/Supplier
        // Register a new supplier
        [HttpPost]
        public async Task<ActionResult<Supplier>> CreateSupplier(
            CreateSupplierDto dto)
        {
            var emailExists = await _context.Suppliers
                .AnyAsync(s => s.Email == dto.Email);

            if (emailExists)
            {
                return Conflict("This email is already registered.");
            }

            var supplier = new Supplier
            {
                BusinessName = dto.BusinessName,
                ContactPerson = dto.ContactPerson,
                Email = dto.Email,
                PhoneNumber = dto.PhoneNumber,
                Address = dto.Address,
                Region = dto.Region,
                Status = "Active"
            };

            _context.Suppliers.Add(supplier);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetSupplierById),
                new { id = supplier.SupplierId },
                supplier);
        }

        // 4. PUT: api/Supplier/5
        // Update supplier details
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSupplier(
            int id,
            UpdateSupplierDto dto)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return NotFound("Supplier not found.");
            }

            var emailExists = await _context.Suppliers
                .AnyAsync(s => s.Email == dto.Email &&
                               s.SupplierId != id);

            if (emailExists)
            {
                return Conflict("This email is already used by another supplier.");
            }

            supplier.BusinessName = dto.BusinessName;
            supplier.ContactPerson = dto.ContactPerson;
            supplier.Email = dto.Email;
            supplier.PhoneNumber = dto.PhoneNumber;
            supplier.Address = dto.Address;
            supplier.Region = dto.Region;
            supplier.Status = dto.Status;

            await _context.SaveChangesAsync();

            return Ok(supplier);
        }

        // 5. DELETE: api/Supplier/5
        // Delete a supplier
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSupplier(int id)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
            {
                return NotFound("Supplier not found.");
            }

            // Check whether the supplier has related records
            bool hasInventory = await _context.InventoryItems
                .AnyAsync(i => i.SupplierId == id);

            bool hasQuotations = await _context.Quotations
                .AnyAsync(q => q.SupplierId == id);

            bool hasDeliveries = await _context.Deliveries
                .AnyAsync(d => d.SupplierId == id);

            if (hasInventory || hasQuotations || hasDeliveries)
            {
                return Conflict(
                    "Cannot delete this supplier because related records exist.");
            }

            _context.Suppliers.Remove(supplier);

            await _context.SaveChangesAsync();

            return Ok("Supplier deleted successfully.");
        }
    }
}
