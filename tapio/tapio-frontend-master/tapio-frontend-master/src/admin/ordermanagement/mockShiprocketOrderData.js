// Mock Shiprocket Orders Data
export const shiprocketOrdersMock = [
  {
    id: "SR001",
    orderId: "#ORD-7752",
    customer: "Sarah Jenkins",
    phone: "+1 (555) 123-4567",
    email: "sarah.jenkins@email.com",
    payment: "Prepaid",
    amount: 845.5,
    weight: 2.5,
    dimensions: "30x20x15",
    status: "DELIVERED",
    shiprocketStatus: "DELIVERED",

    awb: "DTDC987654321",
    courier: "DTDC Express",
    courierPhone: "1800-1234-567",

    pickupDate: "2026-01-01",
    deliveredDate: "2026-01-03",
    estimatedDelivery: "2026-01-03",

    pickupAddress: {
      line1: "123 Business Park",
      line2: "Tech Hub",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India",
    },

    deliveryAddress: {
      line1: "1234 Maple Avenue",
      line2: "Apt 4B",
      city: "Springfield",
      state: "Illinois",
      pincode: "62701",
      country: "USA",
    },

    items: [
      {
        name: "Signature Poke Bowl",
        sku: "POK001",
        qty: 2,
        price: 320,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
      {
        name: "Berry Blast Smoothie",
        sku: "SMO001",
        qty: 3,
        price: 175.5,
        image:
          "https://img.freepik.com/premium-psd/appetizer-platter-with-crackers-dip-delicious-snack-parties-gatherings_1270823-26939.jpg?w=1060",
      },
    ],

    tracking: [
      {
        status: "Order Placed",
        location: "Mumbai, MH",
        time: "2026-01-01 10:30",
        completed: true,
      },
      {
        status: "Picked Up",
        location: "Mumbai Hub",
        time: "2026-01-01 14:10",
        completed: true,
      },
      {
        status: "In Transit",
        location: "Delhi Hub",
        time: "2026-01-02 09:45",
        completed: true,
      },
      {
        status: "Out for Delivery",
        location: "Springfield",
        time: "2026-01-03 08:00",
        completed: true,
      },
      {
        status: "Delivered",
        location: "Springfield, IL",
        time: "2026-01-03 14:30",
        completed: true,
      },
    ],

    canCancel: false,
    cancellable: false,
  },
  {
    id: "SR002",
    orderId: "#ORD-7753",
    customer: "Alex Chen",
    phone: "+1 (555) 876-4567",
    email: "alex.chen@email.com",
    payment: "COD",
    amount: 512.75,
    weight: 1.8,
    dimensions: "25x15x10",
    status: "IN_TRANSIT",
    shiprocketStatus: "IN TRANSIT",

    awb: "BLUEDART556677",
    courier: "Blue Dart",
    courierPhone: "1800-2233-345",

    pickupDate: "2026-01-02",
    deliveredDate: null,
    estimatedDelivery: "2026-01-05",

    pickupAddress: {
      line1: "456 Warehouse St",
      line2: "Sector 5",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      country: "India",
    },

    deliveryAddress: {
      line1: "221 Baker Street",
      line2: "",
      city: "New York",
      state: "NY",
      pincode: "10001",
      country: "USA",
    },

    items: [
      {
        name: "Veg Sandwich",
        sku: "SAN001",
        qty: 4,
        price: 512.75,
        image:
          "https://img.freepik.com/premium-psd/appetizer-platter-with-crackers-dip-delicious-snack-parties-gatherings_1270823-26939.jpg?w=1060",
      },
      {
        name: "Lemon Iced Tea",
        sku: "DRK001",
        qty: 4,
        price: 123,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
      {
        name: "Lemon Iced Tea",
        sku: "DRK001",
        qty: 4,
        price: 78,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
      {
        name: "Lemon Iced Tea",
        sku: "DRK001",
        qty: 4,
        price: 56,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
    ],

    tracking: [
      {
        status: "Order Placed",
        location: "Bangalore, KA",
        time: "2026-01-02 11:15",
        completed: true,
      },
      {
        status: "Picked Up",
        location: "Bangalore Hub",
        time: "2026-01-02 16:30",
        completed: true,
      },
      {
        status: "In Transit",
        location: "Chennai Hub",
        time: "2026-01-03 10:20",
        completed: true,
      },
      {
        status: "Out for Delivery",
        location: "",
        time: null,
        completed: false,
      },
      { status: "Delivered", location: "", time: null, completed: false },
    ],

    canCancel: true,
    cancellable: true,
  },
  {
    id: "SR003",
    orderId: "#ORD-7754",
    customer: "John Doe",
    phone: "+1 (555) 234-5678",
    email: "john.doe@email.com",
    payment: "Prepaid",
    amount: 1250.0,
    weight: 3.2,
    dimensions: "40x30x20",
    status: "PICKUP_SCHEDULED",
    shiprocketStatus: "PICKUP SCHEDULED",

    awb: "FEDEX123456",
    courier: "FedEx",
    courierPhone: "1800-3344-567",

    pickupDate: "2026-01-04",
    deliveredDate: null,
    estimatedDelivery: "2026-01-07",

    pickupAddress: {
      line1: "789 Industrial Area",
      line2: "Phase 2",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India",
    },

    deliveryAddress: {
      line1: "567 Oak Street",
      line2: "Suite 100",
      city: "Los Angeles",
      state: "CA",
      pincode: "90001",
      country: "USA",
    },

    items: [
      {
        name: "Premium Box Set",
        sku: "BOX001",
        qty: 1,
        price: 1250.0,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
      {
        name: "Premium Box Set",
        sku: "BOX001",
        qty: 1,
        price: 1250.0,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
      {
        name: "Premium Box Set",
        sku: "BOX001",
        qty: 1,
        price: 1250.0,
        image:
          "https://img.freepik.com/free-photo/assortment-spiced-chips-white-plate_114579-63316.jpg?t=st=1767761034~exp=1767764634~hmac=5a3434aa06c42b491d8f630f74a22fa0098942db36ba950fcf195f00b9e3ae58&w=1480",
      },
    ],

    tracking: [
      {
        status: "Order Placed",
        location: "Pune, MH",
        time: "2026-01-03 09:00",
        completed: true,
      },
      {
        status: "Pickup Scheduled",
        location: "Pune",
        time: "2026-01-03 10:30",
        completed: true,
      },
      { status: "Picked Up", location: "", time: null, completed: false },
      { status: "In Transit", location: "", time: null, completed: false },
      { status: "Delivered", location: "", time: null, completed: false },
    ],

    canCancel: true,
    cancellable: true,
  },
];
