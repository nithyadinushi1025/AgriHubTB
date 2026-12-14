
namespace AgriHubTB.DTOs
{
    public class RecommendationDto
    {
        public string CropName { get; set; } = string.Empty;

        public string RecommendationText { get; set; }
            = string.Empty;

        public string? Region { get; set; }
    }
}
