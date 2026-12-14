
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs;

public class CreateQuotationDto
{
    [Range(0.01, 100000000)]
    public decimal UnitPrice { get; set; }

    [Range(0, 100000000)]
    public decimal DeliveryFee { get; set; }

    [MaxLength(500)]
    public string? Message { get; set; }
}
