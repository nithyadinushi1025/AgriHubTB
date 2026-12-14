
using System.ComponentModel.DataAnnotations;

namespace AgriHubTB.Models
{
    public class Recommendation
    {
        [Key]
        public int RecommendationId { get; set; }

        public int OfficerId { get; set; }

        [Required]
        public string CropName { get; set; } = "";

        [Required]
        public string RecommendationText { get; set; } = "";

        public string? Region { get; set; }

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;
    }
}
