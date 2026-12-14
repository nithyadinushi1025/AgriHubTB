
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventoryController : ControllerBase
    {
        private readonly AgriConnectDbContext _context;

        public InventoryController(AgriConnectDbContext context)
        {
            _context = context;
        }

        // GET: api/Inventory
        [HttpGet]
        public async Task<ActionResult<IEnumerable<InventoryItem>>> GetInventory()
        {
            var items = await _context.InventoryItems.ToListAsync();
            return Ok(items);
        }

        // GET: api/Inventory/5
        [HttpGet("{id}")]
        public async Task<ActionResult<InventoryItem>> GetInventoryItem(int id)
        {
            var item = await _context.InventoryItems.FindAsync(id);

            if (item == null)
            {
                return NotFound("Inventory item not found.");
            }

            return Ok(item);
        }

        // POST: api/Inventory
        [HttpPost]
        public async Task<ActionResult<InventoryItem>> AddInventoryItem(
            InventoryItemDto dto)
        {
            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == dto.SupplierId);

            if (!supplierExists)
            {
                return BadRequest("Supplier not found.");
            }

            var item = new InventoryItem
            {
                SupplierId = dto.SupplierId,
                ItemName = dto.ItemName,
                Description = dto.Description,
                AvailableQuantity = dto.AvailableQuantity,
                Unit = dto.Unit,
                UnitPrice = dto.UnitPrice,
                IsAvailable = dto.IsAvailable
            };

            _context.InventoryItems.Add(item);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetInventoryItem),
                new { id = item.InventoryItemId },
                item);
        }

        // PUT: api/Inventory/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateInventoryItem(
            int id, InventoryItemDto dto)
        {
            var item = await _context.InventoryItems.FindAsync(id);

            if (item == null)
            {
                return NotFound("Inventory item not found.");
            }

            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == dto.SupplierId);

            if (!supplierExists)
            {
                return BadRequest("Supplier not found.");
            }

            item.SupplierId = dto.SupplierId;
            item.ItemName = dto.ItemName;
            item.Description = dto.Description;
            item.AvailableQuantity = dto.AvailableQuantity;
            item.Unit = dto.Unit;
            item.UnitPrice = dto.UnitPrice;
            item.IsAvailable = dto.IsAvailable;

            await _context.SaveChangesAsync();

            return Ok(item);
        }

        // DELETE: api/Inventory/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInventoryItem(int id)
        {
            var item = await _context.InventoryItems.FindAsync(id);

            if (item == null)
            {
                return NotFound("Inventory item not found.");
            }

            _context.InventoryItems.Remove(item);
            await _context.SaveChangesAsync();

            return Ok("Inventory item deleted successfully.");
        }
    }
}
