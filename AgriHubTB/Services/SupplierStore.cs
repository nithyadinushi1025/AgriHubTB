
using AgriHubTB.Models;

namespace AgriHubTB.Services
{
    public class SupplierStore
    {
        public List<Supplier> Suppliers { get; set; } = new();

        public List<InventoryItem> InventoryItems { get; set; } = new();

        public List<SupplyRequest> SupplyRequests { get; set; } = new();

        public List<Quotation> Quotations { get; set; } = new();

        public List<Delivery> Deliveries { get; set; } = new();

        public int NextSupplierId { get; set; } = 2;

        public int NextInventoryId { get; set; } = 3;

        public int NextQuotationId { get; set; } = 1;

        public int NextDeliveryId { get; set; } = 1;

        public SupplierStore()
        {
            // Sample supplier
            Suppliers.Add(new Supplier
            {
                SupplierId = 1,
                BusinessName = "Green Farm Supplies",
                ContactPerson = "Kamal Perera",
                Email = "greenfarm@example.com",
                PhoneNumber = "0771234567",
                Address = "Colombo, Sri Lanka",
                Region = "Western Province",
                Status = "Active"
            });

            // Sample inventory
            InventoryItems.Add(new InventoryItem
            {
                InventoryItemId = 1,
                SupplierId = 1,
                ItemName = "Organic Fertilizer",
                Description = "High quality organic fertilizer",
                AvailableQuantity = 500,
                Unit = "kg",
                UnitPrice = 150,
                IsAvailable = true
            });

            InventoryItems.Add(new InventoryItem
            {
                InventoryItemId = 2,
                SupplierId = 1,
                ItemName = "Paddy Seeds",
                Description = "Quality paddy seeds",
                AvailableQuantity = 300,
                Unit = "kg",
                UnitPrice = 200,
                IsAvailable = true
            });

            // Sample farmer supply requests
            SupplyRequests.Add(new SupplyRequest
            {
                RequestId = 101,
                FarmerId = 1,
                FarmerName = "Nimal Silva",
                ItemName = "Organic Fertilizer",
                RequestedQuantity = 100,
                Unit = "kg",
                DeliveryLocation = "Gampaha",
                PreferredDate = DateTime.UtcNow.Date.AddDays(10),
                Status = "Open"
            });

            SupplyRequests.Add(new SupplyRequest
            {
                RequestId = 102,
                FarmerId = 2,
                FarmerName = "Sunil Perera",
                ItemName = "Paddy Seeds",
                RequestedQuantity = 50,
                Unit = "kg",
                DeliveryLocation = "Kurunegala",
                PreferredDate = DateTime.UtcNow.Date.AddDays(15),
                Status = "Open"
            });
        }
    }
}
