
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models;

public class Quotation
{
    public int Id { get; set; }

    [Required]
    public int SupplierId { get; set; }

    [Required]
    public int SupplyRequestId { get; set; }

    [Range(0.01, 100000000)]
    public decimal UnitPrice { get; set; }

    [Range(0, 100000000)]
    public decimal DeliveryFee { get; set; }

    [MaxLength(500)]
    public string? Message { get; set; }

    [MaxLength(30)]
    public string Status { get; set; } = "Pending";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Supplier? Supplier { get; set; }

    public SupplyRequest? SupplyRequest { get; set; }
}
