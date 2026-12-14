
using AgriHubTB.Models;

namespace AgriHubTB.Data
{
    public static class SupplierData
    {
        // Supplier information
        public static List<Supplier> Suppliers { get; set; } = new()
        {
            new Supplier
            {
                SupplierId = 1,
                BusinessName = "Green Farm Supplies",
                ContactPerson = "Kamal Perera",
                Email = "greenfarm@gmail.com",
                PhoneNumber = "0771234567",
                Address = "Colombo, Sri Lanka",
                Region = "Western Province",
                Status = "Active"
            }
        };

        // Supplier inventory information
        public static List<InventoryItem> InventoryItems { get; set; } = new()
        {
            new InventoryItem
            {
                InventoryItemId = 1,
                SupplierId = 1,
                ItemName = "Organic Fertilizer",
                Description = "Organic fertilizer for paddy cultivation",
                AvailableQuantity = 500,
                Unit = "kg",
                UnitPrice = 150,
                IsAvailable = true
            },

            new InventoryItem
            {
                InventoryItemId = 2,
                SupplierId = 1,
                ItemName = "Paddy Seeds",
                Description = "High quality paddy seeds",
                AvailableQuantity = 300,
                Unit = "kg",
                UnitPrice = 200,
                IsAvailable = true
            }
        };

        // Sample farmer supply requests
        public static List<SupplyRequest> SupplyRequests { get; set; } = new()
        {
            new SupplyRequest
            {
                RequestId = 101,
                FarmerId = 1,
                FarmerName = "Nimal Silva",
                ItemName = "Organic Fertilizer",
                RequestedQuantity = 100,
                Unit = "kg",
                DeliveryLocation = "Gampaha",
                PreferredDate = DateTime.Today.AddDays(7),
                Status = "Open"
            },

            new SupplyRequest
            {
                RequestId = 102,
                FarmerId = 2,
                FarmerName = "Saman Fernando",
                ItemName = "Paddy Seeds",
                RequestedQuantity = 50,
                Unit = "kg",
                DeliveryLocation = "Kurunegala",
                PreferredDate = DateTime.Today.AddDays(10),
                Status = "Open"
            }
        };

        // Supplier quotations
        public static List<Quotation> Quotations { get; set; } = new();

        // Supplier delivery information
        public static List<Delivery> Deliveries { get; set; } = new();

        // ID generation
        public static int NextSupplierId { get; set; } = 2;

        public static int NextInventoryItemId { get; set; } = 3;

        public static int NextQuotationId { get; set; } = 1;

        public static int NextDeliveryId { get; set; } = 1;
    }
}
