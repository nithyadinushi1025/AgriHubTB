
using Microsoft.EntityFrameworkCore;
using AgriHubTB.Models;
using System.Reflection.Emit;

namespace AgriHubTB.Data
{
    public class OfficerDbContext : DbContext
    {
        public OfficerDbContext(
            DbContextOptions<OfficerDbContext> options)
            : base(options)
        {
        }

        public DbSet<Officer> Officers { get; set; }

        public DbSet<Verification> Verifications { get; set; }

        public DbSet<ComplianceRecord> ComplianceRecords { get; set; }

        public DbSet<Recommendation> Recommendations { get; set; }

        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Officer>()
                .HasIndex(o => o.Email)
                .IsUnique();

            modelBuilder.Entity<Verification>()
                .HasOne<Officer>()
                .WithMany()
                .HasForeignKey(v => v.OfficerId);

            modelBuilder.Entity<ComplianceRecord>()
                .HasOne<Officer>()
                .WithMany()
                .HasForeignKey(c => c.OfficerId);

            modelBuilder.Entity<Recommendation>()
                .HasOne<Officer>()
                .WithMany()
                .HasForeignKey(r => r.OfficerId);
        }
    }
}
