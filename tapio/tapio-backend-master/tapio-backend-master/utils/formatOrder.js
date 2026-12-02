function formatOrder(order) {
  return {
    id: order.orderNumber || `ORD-${order._id}`,
    status: order.orderStatus || "Pending",
    date: order.createdAt
      ? new Date(order.createdAt).toDateString()
      : "N/A",

    total: order.pricing?.grandTotal ?? 0,

    items:
      order.items?.map((item) => ({
        name: item.name || "Product",
        image: item.image || null,
        qty: item.quantity ?? 0,
        unitPrice: item.price?.finalPrice ?? 0,
        subtotal: item.subtotal ?? 0,
      })) || [],

    itemCount: order.items?.length ?? 0,

    shippingAddress: {
      street: order.shippingAddress?.addressLine1 || "N/A",
      city: `${order.shippingAddress?.city || ""}, ${
        order.shippingAddress?.state || ""
      }, ${order.shippingAddress?.pincode || ""}`,
      country: order.shippingAddress?.country || "India",
    },

    payment: {
      method: order.payment?.method
        ? `${order.payment.method} (${order.payment.status})`
        : "Unknown",
      id: order.payment?.razorpay?.paymentId || "N/A",
    },

    subtotal: order.pricing?.subTotal ?? 0,
    shipping: order.pricing?.shippingCharge ?? 0,
    tax: order.pricing?.tax ?? 0,
    taxRate: 5,

    steps: order.shipment?.tracking?.length
      ? order.shipment.tracking.map((t) => ({
          label: t.status,
          date: t.time ? new Date(t.time).toLocaleString() : "N/A",
        }))
      : [
          { label: "Order Placed", date: "Pending" },
          { label: "Order Confirmed", date: "Pending" },
          { label: "Shipped", date: "Pending" },
          { label: "Out for Delivery", date: "Pending" },
          { label: "Delivered", date: "Pending" },
        ],

    currentStep: order.shipment?.tracking?.filter((t) => t.completed).length || 0,

    expanded: true,
  };
}

module.exports = formatOrder;