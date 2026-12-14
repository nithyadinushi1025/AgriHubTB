
namespace AgriHubTB.DTOs
{
    public class VerificationDto
    {
        public int RequestId { get; set; }

        public int? SupplierId { get; set; }

        public string Decision { get; set; } = string.Empty;

        public string? Comments { get; set; }

        public string? ComplianceStatus { get; set; }
    }
}
