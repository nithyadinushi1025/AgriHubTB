
namespace AgriHubTB.Models
{
    public class Quotation
    {
        public int QuotationId { get; set; }

        public int SupplierId { get; set; }

        public int RequestId { get; set; }

        public string ItemName { get; set; } = string.Empty;

        public decimal OfferedQuantity { get; set; }

        public decimal UnitPrice { get; set; }

        public decimal TotalPrice { get; set; }

        public DateTime EstimatedDeliveryDate { get; set; }

        public string Status { get; set; } = "Pending";

        public DateTime SubmittedDate { get; set; } = DateTime.UtcNow;
    }
}
