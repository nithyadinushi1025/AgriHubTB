
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class CreateDeliveryDto
    {
        [Range(1, int.MaxValue)]
        public int SupplierId { get; set; }

        [Range(1, int.MaxValue)]
        public int OrderId { get; set; }

        [Required]
        [StringLength(200)]
        public string DeliveryAddress { get; set; } = string.Empty;

        [Required]
        public DateTime ExpectedDeliveryDate { get; set; }

        [StringLength(500)]
        public string Remarks { get; set; } = string.Empty;
    }
}