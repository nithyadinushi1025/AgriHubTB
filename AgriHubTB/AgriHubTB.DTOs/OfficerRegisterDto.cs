
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class OfficerRegisterDto
    {
        [Required]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MinLength(8)]
        public string Password { get; set; } = string.Empty;

        [Required]
        public string Region { get; set; } = string.Empty;
    }
}
