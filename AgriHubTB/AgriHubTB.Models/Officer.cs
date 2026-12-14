
namespace AgriHubTB.Models
{
    public class Officer
    {
        public int OfficerId { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string PasswordHash { get; set; } = string.Empty;

        public string Region { get; set; } = string.Empty;

        public bool IsActive { get; set; } = true;
    }
}
