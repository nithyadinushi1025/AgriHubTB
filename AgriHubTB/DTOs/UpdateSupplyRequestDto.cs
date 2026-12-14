
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs;

public class UpdateSupplyRequestDto
{
    [Required]
    [MaxLength(100)]
    public string ItemName { get; set; } = string.Empty;

    [Range(0.01, 1000000)]
    public decimal Quantity { get; set; }

    [Required]
    [MaxLength(30)]
    public string Unit { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string DeliveryLocation { get; set; } = string.Empty;

    public DateTime PreferredDate { get; set; }
}
