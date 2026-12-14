
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class InventoryItemDto
    {
        [Required]
        [Range(1, int.MaxValue)]
        public int SupplierId { get; set; }

        [Required]
        [StringLength(100)]
        public string ItemName { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        [Range(0.01, 1000000)]
        public decimal AvailableQuantity { get; set; }

        [Required]
        public string Unit { get; set; } = "kg";

        [Range(0.01, 1000000)]
        public decimal UnitPrice { get; set; }

        public bool IsAvailable { get; set; } = true;
    }
}
