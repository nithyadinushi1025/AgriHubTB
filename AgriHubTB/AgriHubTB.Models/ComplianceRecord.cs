
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models
{
    public class ComplianceRecord
    {
        [Key]
        public int ComplianceId { get; set; }

        public int RequestId { get; set; }

        public int OfficerId { get; set; }

        [Required]
        public string ComplianceType { get; set; } = "";

        [Required]
        public string Status { get; set; } = "Pending";

        public string? Remarks { get; set; }

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;
    }
}
