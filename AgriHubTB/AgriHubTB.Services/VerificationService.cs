
using Microsoft.EntityFrameworkCore;
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;

namespace AgriHubTB.Services
{
    public class VerificationService : IVerificationService
    {
        private readonly OfficerDbContext _context;

        public VerificationService(OfficerDbContext context)
        {
            _context = context;
        }

        public async Task<Verification> CreateVerification(
            VerificationDto dto, int officerId)
        {
            var verification = new Verification
            {
                RequestId = dto.RequestId,
                SupplierId = dto.SupplierId,
                OfficerId = officerId,
                Decision = "Pending",
                Comments = dto.Comments,
                ComplianceStatus = dto.ComplianceStatus,
                VerificationDate = DateTime.UtcNow
            };

            _context.Verifications.Add(verification);

            await _context.SaveChangesAsync();

            return verification;
        }

        public async Task<List<Verification>> GetAllVerifications()
        {
            return await _context.Verifications
                .AsNoTracking()
                .OrderByDescending(v => v.VerificationDate)
                .ToListAsync();
        }

        public async Task<Verification?> GetVerificationById(int id)
        {
            return await _context.Verifications
                .FirstOrDefaultAsync(v =>
                    v.VerificationId == id);
        }

        public async Task<Verification?> UpdateDecision(
            int id, VerificationDto dto, int officerId)
        {
            var verification = await _context.Verifications
                .FirstOrDefaultAsync(v =>
                    v.VerificationId == id &&
                    v.OfficerId == officerId);

            if (verification == null)
                return null;

            if (verification.Decision != "Pending")
                throw new InvalidOperationException(
                    "This verification has already been processed.");

            if (dto.Decision != "Approved" &&
                dto.Decision != "Rejected")
                throw new ArgumentException(
                    "Decision must be Approved or Rejected.");

            verification.Decision = dto.Decision;
            verification.Comments = dto.Comments;
            verification.ComplianceStatus = dto.ComplianceStatus;
            verification.VerificationDate = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return verification;
        }
    }
}
