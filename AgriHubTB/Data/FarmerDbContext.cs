
using AgriHubTB.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace AgriHubTB.Data;

public class FarmerDbContext : IdentityDbContext<ApplicationUser>
{
    public FarmerDbContext(DbContextOptions<FarmerDbContext> options)
        : base(options)
    {
    }

    public DbSet<Farmer> Farmers => Set<Farmer>();

    public DbSet<SupplyRequest> SupplyRequests => Set<SupplyRequest>();

    public DbSet<Supplier> Suppliers => Set<Supplier>();

    public DbSet<Quotation> Quotations => Set<Quotation>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Farmer and supply request relationship
        modelBuilder.Entity<Farmer>()
            .HasMany(f => f.SupplyRequests)
            .WithOne(r => r.Farmer)
            .HasForeignKey(r => r.FarmerId)
            .OnDelete(DeleteBehavior.Cascade);

        // Unique authentication user for each farmer
        modelBuilder.Entity<Farmer>()
            .HasIndex(f => f.AuthUserId)
            .IsUnique()
            .HasFilter("[AuthUserId] IS NOT NULL");

        // Unique authentication user for each supplier
        modelBuilder.Entity<Supplier>()
            .HasIndex(s => s.AuthUserId)
            .IsUnique()
            .HasFilter("[AuthUserId] IS NOT NULL");

        // Supplier and quotation relationship
        modelBuilder.Entity<Supplier>()
            .HasMany(s => s.Quotations)
            .WithOne(q => q.Supplier)
            .HasForeignKey(q => q.SupplierId)
            .OnDelete(DeleteBehavior.Cascade);

        // Supply request and quotation relationship
        modelBuilder.Entity<SupplyRequest>()
            .HasMany<Quotation>()
            .WithOne(q => q.SupplyRequest)
            .HasForeignKey(q => q.SupplyRequestId)
            .OnDelete(DeleteBehavior.Cascade);

        // A supplier can submit only one quotation per request
        modelBuilder.Entity<Quotation>()
            .HasIndex(q => new { q.SupplierId, q.SupplyRequestId })
            .IsUnique();

        // Decimal precision
        modelBuilder.Entity<SupplyRequest>()
            .Property(r => r.Quantity)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Quotation>()
            .Property(q => q.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Quotation>()
            .Property(q => q.DeliveryFee)
            .HasPrecision(18, 2);
    }
}
