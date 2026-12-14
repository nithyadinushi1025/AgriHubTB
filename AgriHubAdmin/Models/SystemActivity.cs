
namespace AgriHubAdmin.Models
{
    public class SystemActivity
    {
        public int Id { get; set; }

        public string ActivityType { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string PerformedBy { get; set; } = string.Empty;

        public DateTime ActivityDate { get; set; } = DateTime.UtcNow;
    }
}
