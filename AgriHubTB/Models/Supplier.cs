
namespace AgriHubTB.Models
{
    public class Supplier
    {
        public int SupplierId { get; set; }

        public string BusinessName { get; set; } = string.Empty;

        public string ContactPerson { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public string Region { get; set; } = string.Empty;

        public string Status { get; set; } = "Active";
    }
}
