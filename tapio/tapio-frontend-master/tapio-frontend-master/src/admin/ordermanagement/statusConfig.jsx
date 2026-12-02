import {
  TruckOutlined,
  DropboxOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  StopOutlined,
  SendOutlined,
  RollbackOutlined,
  CloseCircleOutlined
} from "@ant-design/icons";

export const statusConfig = {
  // 🟢 ORDER FLOW
  created: {
    color: "default",
    bg: "#f1f5f9",
    textColor: "#475569",
    icon: <ClockCircleOutlined />,
    text: "Created",
  },

  confirmed: {
    color: "blue",
    bg: "#dbeafe",
    textColor: "#1d4ed8",
    icon: <CheckCircleOutlined />,
    text: "Confirmed",
  },

  packed: {
    color: "gold",
    bg: "#fef9c3",
    textColor: "#ca8a04",
    icon: <DropboxOutlined />,
    text: "Packed",
  },

  shipped: {
    color: "purple",
    bg: "#ede9fe",
    textColor: "#7c3aed",
    icon: <TruckOutlined />,
    text: "Shipped",
  },

  delivered: {
    color: "success",
    bg: "#dcfce7",
    textColor: "#16a34a",
    icon: <CheckCircleOutlined />,
    text: "Delivered",
  },

  cancelled: {
    color: "error",
    bg: "#fee2e2",
    textColor: "#dc2626",
    icon: <StopOutlined />,
    text: "Cancelled",
  },

  returned: {
    color: "volcano",
    bg: "#ffedd5",
    textColor: "#ea580c",
    icon: <RollbackOutlined />,
    text: "Returned",
  },

  // 🚚 SHIPMENT FLOW (DIFFERENT COLORS FROM ORDER FLOW)
  pending: {
    color: "default",
    bg: "#f8fafc",
    textColor: "#64748b",
    icon: <ClockCircleOutlined />,
    text: "Pending",
  },

  processing: {
    color: "cyan",
    bg: "#cffafe",
    textColor: "#0891b2",
    icon: <SendOutlined />,
    text: "Processing",
  },

  out_for_delivery: {
    color: "geekblue",
    bg: "#e0e7ff",
    textColor: "#4338ca",
    icon: <TruckOutlined />,
    text: "Out for Delivery",
  },
};
export const paymentStatusConfig = {
  pending: {
    color: "#f59e0b",
    bg: "#fef3c7",
    icon: <ClockCircleOutlined />,
    text: "Pending",
  },
  paid: {
    color: "#10b981",
    bg: "#d1fae5",
    icon: <CheckCircleOutlined />,
    text: "Paid",
  },
  failed: {
    color: "#ef4444",
    bg: "#fee2e2",
    icon: <CloseCircleOutlined />,
    text: "Failed",
  },
  refunded: {
    color: "#6366f1",
    bg: "#e0e7ff",
    icon: <RollbackOutlined />,
    text: "Refunded",
  },
};
