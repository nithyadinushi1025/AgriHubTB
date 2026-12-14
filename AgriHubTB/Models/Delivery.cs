
namespace AgriHubTB.Models
{
    public class Delivery
    {
        public int DeliveryId { get; set; }

        public int SupplierId { get; set; }

        public int OrderId { get; set; }

        public string DeliveryAddress { get; set; } = string.Empty;

        public DateTime ExpectedDeliveryDate { get; set; }

        public DateTime? ActualDeliveryDate { get; set; }

        public string DeliveryStatus { get; set; } = "Preparing";

        public string Remarks { get; set; } = string.Empty;
    }
}
