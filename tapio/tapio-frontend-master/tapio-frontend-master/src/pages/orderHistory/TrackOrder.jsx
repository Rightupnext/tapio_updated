import { useLocation } from "react-router-dom";
import Header from "./Header";
import ProductHero from "./ProductHero";
import OrderMeta from "./OrderMeta";
import RecentUpdates from "./RecentUpdates";
import DeliveryStatus from "./DeliveryStatus";
import SupportBanner from "./SupportBanner";

// ✅ Shipment flow order
const STATUS_FLOW = [
  "pending",
  "processing",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "returned",
];

// ✅ Build timeline steps from API
const buildSteps = (order) => {
  const shipmentStatus = order?.shipment?.status || "pending";

  // ✅ Base steps
  let steps = [
    { key: "pending", label: "Order Placed", date: "" },
    { key: "processing", label: "Processing", date: "" },
    { key: "shipped", label: "Shipped", date: "" },
    { key: "out_for_delivery", label: "Out for Delivery", date: "" },
    { key: "delivered", label: "Delivered", date: "" },
  ];

  // ✅ Special cases
  if (shipmentStatus === "cancelled") {
    steps = [
      { key: "pending", label: "Order Placed", date: "" },
      { key: "cancelled", label: "Cancelled", date: "" },
    ];
  }

  if (shipmentStatus === "returned") {
    steps = [
      { key: "pending", label: "Order Placed", date: "" },
      { key: "shipped", label: "Shipped", date: "" },
      { key: "returned", label: "Returned", date: "" },
    ];
  }

  // ✅ Set created date
  steps[0].date = new Date(order.createdAt).toLocaleString();

  // ✅ Fill tracking data
  order?.shipment?.tracking?.forEach((track) => {
    const step = steps.find((s) => s.key === track.status);
    if (step) {
      step.date = new Date(track.time).toLocaleString();
    }
  });

  // ✅ Find current step
  let currentStep = steps.findIndex((s) => s.key === shipmentStatus);

  if (currentStep === -1) currentStep = 0;

  return { steps, currentStep };
};

export default function TrackOrder() {
  const location = useLocation();
  const order = location.state?.order;

  // ✅ Safety check
  if (!order) {
    return <p className="p-4">No Order Found</p>;
  }

  // ✅ Convert API → UI
  const { steps, currentStep } = buildSteps(order);

  return (
    <div className="relative flex flex-col bg-white max-w-2xl mx-auto p-8">
      
      {/* Header */}
      <Header />

      <div className="flex-1 overflow-y-auto">

        {/* Product */}
        <ProductHero order={order} />

        {/* Order Info */}
        <OrderMeta order={order} />

        <div className="mx-4 my-4 border-t border-gray-100" />

        {/* ✅ Shipment Timeline */}
        <DeliveryStatus steps={steps} currentStep={currentStep} />

        <div className="mx-4 my-4 border-t border-gray-100" />

        {/* ✅ Tracking Updates */}
        <RecentUpdates updates={order?.shipment?.tracking || []} />

        <div className="mx-4 my-3 border-t border-gray-100" />

        {/* Support */}
        <SupportBanner />
      </div>
    </div>
  );
}