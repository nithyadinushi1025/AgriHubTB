
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class UpdateDeliveryDto
    {
        [Required]
        [RegularExpression(
            "^(Preparing|Dispatched|In Transit|Delivered|Cancelled)$",
            ErrorMessage = "Invalid delivery status.")]
        public string DeliveryStatus { get; set; } = "Preparing";

        public DateTime? ActualDeliveryDate { get; set; }

        [StringLength(500)]
        public string Remarks { get; set; } = string.Empty;
    }
}
