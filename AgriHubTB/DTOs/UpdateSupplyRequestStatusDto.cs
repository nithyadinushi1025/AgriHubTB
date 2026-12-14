
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs;

public class UpdateSupplyRequestStatusDto
{
    [Required]
    public string Status { get; set; } = string.Empty;
}
