
namespace AgriHubTB.Models
{
    public class SupplyRequest
    {
        public int RequestId { get; set; }

        public int FarmerId { get; set; }

        public string FarmerName { get; set; } = string.Empty;

        public string ItemName { get; set; } = string.Empty;

        public decimal RequestedQuantity { get; set; }

        public string Unit { get; set; } = "kg";

        public string DeliveryLocation { get; set; } = string.Empty;

        public DateTime PreferredDate { get; set; }

        public string Status { get; set; } = "Open";
    }
}
