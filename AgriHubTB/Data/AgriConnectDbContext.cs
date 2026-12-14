
using Microsoft.EntityFrameworkCore;
using AgriHubTB.Models;

namespace AgriHubTB.Data
{
    public class AgriConnectDbContext : DbContext
    {
        public AgriConnectDbContext(
            DbContextOptions<AgriConnectDbContext> options)
            : base(options)
        {
        }

        // Database tables
        public DbSet<Supplier> Suppliers { get; set; }

        public DbSet<InventoryItem> InventoryItems { get; set; }

        public DbSet<SupplyRequest> SupplyRequests { get; set; }

        public DbSet<Quotation> Quotations { get; set; }

        public DbSet<Delivery> Deliveries { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Primary keys
            modelBuilder.Entity<Supplier>()
                .HasKey(s => s.SupplierId);

            modelBuilder.Entity<InventoryItem>()
                .HasKey(i => i.InventoryItemId);

            modelBuilder.Entity<SupplyRequest>()
                .HasKey(r => r.RequestId);

            modelBuilder.Entity<Quotation>()
                .HasKey(q => q.QuotationId);

            modelBuilder.Entity<Delivery>()
                .HasKey(d => d.DeliveryId);


            // Supplier email must be unique
            modelBuilder.Entity<Supplier>()
                .HasIndex(s => s.Email)
                .IsUnique();


            // Decimal precision
            modelBuilder.Entity<InventoryItem>()
                .Property(i => i.UnitPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<InventoryItem>()
                .Property(i => i.AvailableQuantity)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Quotation>()
                .Property(q => q.UnitPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Quotation>()
                .Property(q => q.TotalPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Quotation>()
                .Property(q => q.OfferedQuantity)
                .HasPrecision(18, 2);

            modelBuilder.Entity<SupplyRequest>()
                .Property(r => r.RequestedQuantity)
                .HasPrecision(18, 2);


            // InventoryItem relationship with Supplier
            modelBuilder.Entity<InventoryItem>()
                .HasOne<Supplier>()
                .WithMany()
                .HasForeignKey(i => i.SupplierId)
                .OnDelete(DeleteBehavior.NoAction);


            // Quotation relationship with Supplier
            modelBuilder.Entity<Quotation>()
                .HasOne<Supplier>()
                .WithMany()
                .HasForeignKey(q => q.SupplierId)
                .OnDelete(DeleteBehavior.NoAction);


            // Quotation relationship with SupplyRequest
            modelBuilder.Entity<Quotation>()
                .HasOne<SupplyRequest>()
                .WithMany()
                .HasForeignKey(q => q.RequestId)
                .OnDelete(DeleteBehavior.NoAction);


            // Delivery relationship with Supplier
            modelBuilder.Entity<Delivery>()
                .HasOne<Supplier>()
                .WithMany()
                .HasForeignKey(d => d.SupplierId)
                .OnDelete(DeleteBehavior.NoAction);
        }
    }
}
