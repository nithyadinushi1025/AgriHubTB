
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class CreateQuotationDto
    {
        [Range(1, int.MaxValue)]
        public int RequestId { get; set; }

        [Required]
        [StringLength(100)]
        public string ItemName { get; set; } = string.Empty;

        [Range(0.01, 1000000)]
        public decimal OfferedQuantity { get; set; }

        [Range(0.01, 1000000)]
        public decimal UnitPrice { get; set; }

        [Required]
        public DateTime EstimatedDeliveryDate { get; set; }
    }
}
