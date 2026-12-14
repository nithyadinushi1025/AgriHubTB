
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class UpdateQuotationDto
    {
        [Range(0.01, 1000000)]
        public decimal OfferedQuantity { get; set; }

        [Range(0.01, 1000000)]
        public decimal UnitPrice { get; set; }

        public DateTime EstimatedDeliveryDate { get; set; }
    }
}
