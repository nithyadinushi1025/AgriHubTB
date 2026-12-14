using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models;

public class Farmer
{
    public int Id { get; set; }

    // References the user in the Authentication Service
    public string? AuthUserId { get; set; }

    [Required]
    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(20)]
    public string? PhoneNumber { get; set; }

    [Required]
    [MaxLength(200)]
    public string Location { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<SupplyRequest> SupplyRequests { get; set; }
        = new List<SupplyRequest>();
}
