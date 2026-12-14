using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models;

public class SupplyRequest
{
    public int Id { get; set; }

    [Required]
    public int FarmerId { get; set; }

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

    [MaxLength(30)]
    public string Status { get; set; } = "Pending";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Farmer? Farmer { get; set; }
}
