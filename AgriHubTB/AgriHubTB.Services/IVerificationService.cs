
using AgriHubTB.DTOs;
using AgriHubTB.Models;

namespace AgriHubTB.Services
{
    public interface IVerificationService
    {
        Task<Verification> CreateVerification(
            VerificationDto dto, int officerId);

        Task<List<Verification>> GetAllVerifications();

        Task<Verification?> GetVerificationById(int id);

        Task<Verification?> UpdateDecision(
            int id, VerificationDto dto, int officerId);
    }
}
