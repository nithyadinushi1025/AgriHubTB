
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class OfficerLoginDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;
    }
}
