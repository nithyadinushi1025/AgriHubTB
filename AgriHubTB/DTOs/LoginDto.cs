
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs;

public class LoginDto
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;

    [Required]
    [RegularExpression(
        "^(Farmer|Supplier|Officer|Admin)$",
        ErrorMessage = "Please select a valid account role."
    )]
    public string Role { get; set; } = string.Empty;
}
