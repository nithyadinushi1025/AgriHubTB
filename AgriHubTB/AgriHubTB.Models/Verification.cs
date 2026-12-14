
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models
{
    public class Verification
    {
        [Key]
        public int VerificationId { get; set; }

        [Required]
        public int RequestId { get; set; }

        public int OfficerId { get; set; }

        public int? SupplierId { get; set; }

        public string Decision { get; set; } = "Pending";

        public string? Comments { get; set; }

        public DateTime VerificationDate { get; set; }
            = DateTime.UtcNow;

        public string? ComplianceStatus { get; set; }
    }
}
