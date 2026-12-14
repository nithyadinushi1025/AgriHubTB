
namespace AgriHubTB.Models
{
    public class InventoryItem
    {
        public int InventoryItemId { get; set; }

        public int SupplierId { get; set; }

        public string ItemName { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public decimal AvailableQuantity { get; set; }

        public string Unit { get; set; } = "kg";

        public decimal UnitPrice { get; set; }

        public bool IsAvailable { get; set; } = true;
    }
}
