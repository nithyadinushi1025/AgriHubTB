
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.DTOs
{
    public class UpdateSupplierDto
    {
        [Required]
        [StringLength(100)]
        public string BusinessName { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string ContactPerson { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [Phone]
        public string PhoneNumber { get; set; } = string.Empty;

        [Required]
        public string Address { get; set; } = string.Empty;

        [Required]
        public string Region { get; set; } = string.Empty;

        [Required]
        [RegularExpression("^(Active|Inactive)$")]
        public string Status { get; set; } = "Active";
    }
}
