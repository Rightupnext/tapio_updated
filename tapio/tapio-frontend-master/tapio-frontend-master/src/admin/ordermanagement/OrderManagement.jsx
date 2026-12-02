import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Tag,
  Badge,
  Avatar,
  Tooltip,
  Input,
  Select,
  Button,
  Drawer,
  Card,
  Typography,
  Divider,
  Row,
  Col,
  Image,
  Modal,
  Descriptions,
} from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  EyeOutlined,
  ShoppingOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  TruckOutlined,
  ReloadOutlined,
  EnvironmentOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  CreditCardOutlined,
  InboxOutlined,
  DownloadOutlined,
  RollbackOutlined,
  SendOutlined,
  DropboxOutlined,
  StopOutlined,
} from "@ant-design/icons";
import { fetchOrders, updateOrderStatus } from "../../store/slices/order.slice";
import { getSocket } from "../../utils/socket";
import { paymentStatusConfig, statusConfig } from "./statusConfig";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
const { Option } = Select;

const STATUS_CONFIG = {
  created: {
    color: "default",
    icon: <ClockCircleOutlined />,
    label: "Created",
  },

  confirmed: {
    color: "processing",
    icon: <CheckCircleOutlined />,
    label: "Confirmed",
  },

  packed: {
    color: "warning",
    icon: <DropboxOutlined />,
    label: "Packed",
  },

  shipped: {
    color: "processing",
    icon: <TruckOutlined />,
    label: "Shipped",
  },

  delivered: {
    color: "success",
    icon: <CheckCircleOutlined />,
    label: "Delivered",
  },

  cancelled: {
    color: "error",
    icon: <StopOutlined />,
    label: "Cancelled",
  },

  returned: {
    color: "warning",
    icon: <RollbackOutlined />,
    label: "Returned",
  },

  // SHIPMENT STATUS (same palette)
  pending: {
    color: "default",
    icon: <ClockCircleOutlined />,
    label: "Pending",
  },

  processing: {
    color: "processing",
    icon: <SendOutlined />,
    label: "Processing",
  },

  out_for_delivery: {
    color: "processing",
    icon: <TruckOutlined />,
    label: "Out for Delivery",
  },
};

const PAYMENT_STATUS = {
  paid: { color: "#10b981", bg: "#d1fae5", label: "Paid" },
  pending: { color: "#f59e0b", bg: "#fef3c7", label: "Pending" },
  failed: { color: "#ef4444", bg: "#fee2e2", label: "Failed" },
};

export default function OrderManagement() {
  const dispatch = useDispatch();
  const { list: Orders = [] } = useSelector((state) => state.orders);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState(null);
  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const filtered = Orders.filter((o) => {
    if (o.orderStatus === "created") return false;
    const matchSearch =
      o.orderNumber?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all" || o.orderStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  // Summary stats
  const totalRevenue = Orders.reduce(
    (s, o) => s + (o.pricing?.grandTotal || 0),
    0,
  );
  const confirmedCount = Orders.filter(
    (o) => o.orderStatus === "confirmed",
  ).length;
  const pendingCount = Orders.filter((o) => o.orderStatus === "pending").length;

  const openDetail = (order) => {
    setSelectedOrder(order);
    setDrawerOpen(true);
  };
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handleOrderUpdate = (data) => {
      console.log("🔥 Socket:", data);

      dispatch(fetchOrders());
    };

    socket.on("order:statusUpdated", handleOrderUpdate);

    return () => {
      socket.off("order:statusUpdated", handleOrderUpdate);
    };
  }, [dispatch]);
  useEffect(() => {
    if (!selectedOrder?._id) return;

    const updated = Orders.find((o) => o._id === selectedOrder._id);
    if (updated) {
      setSelectedOrder(updated);
    }
  }, [Orders]);
  const handleOrderUpdate = (value) => {
    if (!selectedOrder) return;

    // ✅ Update UI instantly
    setSelectedOrder((prev) => ({
      ...prev,
      ...value,
      payment: value.payment
        ? { ...prev.payment, ...value.payment }
        : prev.payment,
    }));

    // ✅ Then call API
    dispatch(
      updateOrderStatus({
        id: selectedOrder._id,
        ...value,
      }),
    );
  };
  const columns = [
    {
      title: "Order",
      dataIndex: "orderNumber",
      key: "orderNumber",
      render: (num, record) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-slate-800 text-sm font-mono tracking-tight">
            {num}
          </span>
          <span className="text-xs text-slate-400">
            {new Date(record.createdAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
      ),
    },
    {
      title: "Customer",
      key: "customer",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar
            size={36}
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              fontSize: 14,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {record.user?.name?.[0]?.toUpperCase()}
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-slate-800 text-sm leading-tight">
              {record.user?.name}
            </span>
            <span className="text-xs text-slate-400">{record.user?.email}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Items",
      key: "items",
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          {record.items?.slice(0, 2).map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
              <Tooltip title={item.name}>
                <span className="text-xs text-slate-600 truncate max-w-[160px]">
                  {item.name}
                </span>
              </Tooltip>
              <span className="text-xs text-slate-400 flex-shrink-0">
                ×{item.quantity}
              </span>
            </div>
          ))}
          {record.items?.length > 2 && (
            <span className="text-xs text-violet-500 font-medium">
              +{record.items.length - 2} more
            </span>
          )}
        </div>
      ),
    },
    {
      title: "Amount",
      key: "amount",
      render: (_, record) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-800 text-base">
            ₹{record.pricing?.grandTotal?.toLocaleString("en-IN")}
          </span>
          {record.pricing?.shippingCharge > 0 && (
            <span className="text-xs text-slate-400">
              +₹{record.pricing.shippingCharge} shipping
            </span>
          )}
        </div>
      ),
    },
    {
      title: "Payment",
      key: "payment",
      render: (_, record) => {
        const ps =
          PAYMENT_STATUS[record.payment?.status] || PAYMENT_STATUS.pending;
        return (
          <span
            className="px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{ color: ps.color, background: ps.bg }}
          >
            {ps.label}
          </span>
        );
      },
    },
    {
      title: "Status",
      key: "status",
      render: (_, record) => {
        const cfg = STATUS_CONFIG[record.orderStatus] || STATUS_CONFIG.pending;
        return (
          <Tag
            icon={cfg.icon}
            color={cfg.color}
            className="rounded-full px-3 py-0.5 text-xs font-semibold border-0"
          >
            {cfg.label}
          </Tag>
        );
      },
    },
    {
      title: "Shipment",
      key: "shipment",
      render: (_, record) => (
        <Badge
          status={
            record.shipment?.status === "pending" ? "warning" : "processing"
          }
          text={
            <span className="capitalize text-xs text-slate-500">
              {record.shipment?.status || "—"}
            </span>
          }
        />
      ),
    },
    {
      title: "",
      key: "action",
      render: (_, record) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => openDetail(record)}
          className="text-violet-500 hover:text-violet-700 hover:bg-violet-50 rounded-lg"
        >
          View
        </Button>
      ),
    },
  ];
  const handleView = (design) => {
    setSelectedDesign(design); // ✅ store design
    setOpenModal(true);
  };
  return (
    <>
      <div className="min-h-screen bg-slate-50 p-6 font-sans">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-0.5">
              Order Management
            </h1>
            <p className="text-sm text-slate-400">
              Track, manage and fulfill customer orders
            </p>
          </div>
          <Button
            icon={<ReloadOutlined />}
            onClick={() => dispatch(fetchOrders())}
            className="rounded-lg border-slate-200 text-slate-600 hover:border-violet-400 hover:text-violet-600"
          >
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <Row gutter={16} className="mb-6">
          {[
            {
              label: "Total Orders",
              value: Orders.length,
              icon: <ShoppingOutlined />,
              color: "#7c3aed",
              bg: "#ede9fe",
            },
            {
              label: "Total Revenue",
              value: `₹${totalRevenue.toLocaleString("en-IN")}`,
              icon: <DollarOutlined />,
              color: "#059669",
              bg: "#d1fae5",
              isString: true,
            },
            {
              label: "Confirmed",
              value: confirmedCount,
              icon: <CheckCircleOutlined />,
              color: "#16a34a",
              bg: "#dcfce7",
            },
            {
              label: "Pending",
              value: pendingCount,
              icon: <ClockCircleOutlined />,
              color: "#d97706",
              bg: "#fef3c7",
            },
          ].map((stat) => (
            <Col xs={24} sm={12} lg={6} key={stat.label}>
              <Card
                className="rounded-2xl border-0 shadow-sm hover:shadow-md transition-shadow"
                bodyStyle={{ padding: "20px 24px" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
                      {stat.label}
                    </p>
                    <p
                      className="text-2xl font-bold"
                      style={{ color: stat.color }}
                    >
                      {stat.isString ? stat.value : stat.value}
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: stat.bg, color: stat.color }}
                  >
                    {stat.icon}
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Filters */}
        <Card
          className="rounded-2xl border-0 shadow-sm mb-4"
          bodyStyle={{ padding: "16px 20px" }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Input
              prefix={<SearchOutlined className="text-slate-400" />}
              placeholder="Search by order ID, name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-xl border-slate-200 max-w-xs"
              allowClear
            />
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              className="rounded-xl min-w-[160px]"
              suffixIcon={<FilterOutlined className="text-slate-400" />}
            >
              <Option value="all">All Statuses</Option>
              {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                <Option key={k} value={k}>
                  {v.label}
                </Option>
              ))}
            </Select>
            <span className="ml-auto text-sm text-slate-400">
              {filtered.length} of {Orders.length} orders
            </span>
          </div>
        </Card>

        {/* Table */}
        <Card
          className="rounded-2xl border-0 shadow-sm"
          bodyStyle={{ padding: 0, overflow: "hidden", overflowX: "scroll" }}
        >
          <Table
            dataSource={filtered}
            columns={columns}
            rowKey="_id"
            pagination={{
              pageSize: 8,
              showSizeChanger: false,
              showTotal: (total) => `${total} orders`,
              className: "px-6 pb-4",
            }}
            locale={{
              emptyText: (
                <div className="py-16 flex flex-col items-center gap-3 text-slate-400">
                  <InboxOutlined className="text-4xl" />
                  <span>No orders found</span>
                </div>
              ),
            }}
            rowClassName="hover:bg-violet-50/40 transition-colors cursor-pointer"
            className="orders-table"
          />
        </Card>

        {/* Detail Drawer */}
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          width={520}
          title={
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                <ShoppingOutlined className="text-violet-600" />
              </div>
              <div>
                <div className="font-bold text-slate-800 text-sm font-mono">
                  {selectedOrder?.orderNumber}
                </div>
                <div className="text-xs text-slate-400 font-normal">
                  Order Details
                </div>
              </div>
            </div>
          }
          className="order-drawer"
        >
          {selectedOrder && (
            <div className="space-y-6">
              {/* Status Banner */}
              <div
                className="rounded-xl p-4 flex items-center justify-between"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed11 0%, #4f46e511 100%)",
                  border: "1px solid #7c3aed22",
                }}
              >
                <div>
                  <p className="text-xs text-slate-500 mb-1">Order Status</p>
                  <Select
                    value={selectedOrder.orderStatus}
                    style={{ width: 180 }}
                    onChange={(value) =>
                      handleOrderUpdate({ orderStatus: value })
                    }
                  >
                    {Object.entries(statusConfig).map(([key, cfg]) => (
                      <Select.Option
                        key={key}
                        value={key}
                        disabled={key === "delivered"}
                      >
                        <div
                          className="flex items-center gap-2 px-2 py-1 rounded-md"
                          style={{
                            background: cfg.bg,
                            color: cfg.textColor,
                          }}
                        >
                          {cfg.icon}
                          {cfg.text}
                        </div>
                      </Select.Option>
                    ))}
                  </Select>
                  <Tag
                    icon={STATUS_CONFIG[selectedOrder.orderStatus]?.icon}
                    color={STATUS_CONFIG[selectedOrder.orderStatus]?.color}
                    className="rounded-full text-sm px-3 py-0.5"
                  >
                    {STATUS_CONFIG[selectedOrder.orderStatus]?.label}
                  </Tag>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-1">Order Date</p>
                  <p className="text-sm font-semibold text-slate-700">
                    {new Date(selectedOrder.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      },
                    )}
                  </p>
                </div>
              </div>

              {/* Customer */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <UserOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Customer Info
                  </span>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <UserOutlined className="text-slate-400 w-4" />
                    {selectedOrder.user?.name}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MailOutlined className="text-slate-400 w-4" />
                    {selectedOrder.user?.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <PhoneOutlined className="text-slate-400 w-4" />
                    {selectedOrder.shippingAddress?.phone}
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <EnvironmentOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Shipping Address
                  </span>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 leading-relaxed">
                  <p className="font-medium text-slate-800">
                    {selectedOrder.shippingAddress?.fullName}
                  </p>
                  <p>{selectedOrder.shippingAddress?.addressLine1}</p>
                  {selectedOrder.shippingAddress?.addressLine2 && (
                    <p>{selectedOrder.shippingAddress.addressLine2}</p>
                  )}
                  <p>
                    {selectedOrder.shippingAddress?.city},{" "}
                    {selectedOrder.shippingAddress?.state} –{" "}
                    {selectedOrder.shippingAddress?.pincode}
                  </p>
                  <p>{selectedOrder.shippingAddress?.country}</p>
                </div>
              </div>

              {/* Items */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ShoppingOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Order Items
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedOrder.items?.map((item) => (
                    <div
                      key={item._id}
                      className="bg-slate-50 rounded-xl p-4 flex items-start gap-3"
                    >
                      {/* Product Image */}
                      <img
                        src={`${import.meta.env.VITE_API_BASE_URL}${item.product?.images?.[0]?.url}`}
                        alt={item.name}
                        className="w-12 h-12 rounded-md object-cover"
                      />

                      <div className="flex-1 min-w-0">
                        {/* Product Name */}
                        <p className="text-sm font-semibold text-slate-800 truncate">
                          {item.name}
                        </p>

                        {/* Product Code */}
                        <p className="text-xs text-slate-500">
                          Code: {item.product?.product_Code}
                        </p>

                        {/* Category */}
                        <p className="text-xs text-slate-500">
                          Category: {item.product?.category}
                        </p>

                        {/* Quantity + Price */}
                        <p className="text-xs text-slate-400 mt-1">
                          Qty: {item.quantity} {item.unit} · Base ₹
                          {item.price?.basePrice}
                          {item.price?.discount > 0 &&
                            ` · ${item.price.discount}% off`}
                        </p>

                        {/* User Details */}
                        {/* User Details */}
                        <div className="mt-2 text-xs text-slate-600 space-y-1">
                          <p>
                            <b>Name:</b> {item.userDetails?.name}
                          </p>
                          <p>
                            <b>Phone:</b> {item.userDetails?.phone}
                          </p>
                          <p>
                            <b>Designation:</b> {item.userDetails?.designation}
                          </p>
                          <p>
                            <b>Company:</b> {item.userDetails?.company}
                          </p>
                          <p>
                            <b>Email:</b> {item.userDetails?.email}
                          </p>

                          <Link
                            to={`/admin/published/${item.route}`}
                            target="_blank"
                            className="text-violet-600 hover:underline"
                          >
                            <span className="flex items-center gap-1">
                              User Profile Preview
                              <ExternalLink />
                            </span>
                          </Link>
                          {/* Logo Preview */}
                          {item.userDetails?.logo && (
                            <div className="flex items-center gap-3 mt-2">
                              <Image
                                width={60}
                                height={60}
                                className="rounded-md object-contain border"
                                src={`${import.meta.env.VITE_API_BASE_URL}${item.userDetails.logo}`}
                                preview={{
                                  src: `${import.meta.env.VITE_API_BASE_URL}${item.userDetails.logo}`,
                                }}
                              />

                              {/* Download Button */}
                              <Button
                                size="small"
                                icon={<DownloadOutlined />}
                                onClick={() => {
                                  const link = document.createElement("a");
                                  link.href = `${import.meta.env.VITE_API_BASE_URL}${item.userDetails.logo}`;
                                  link.download = "logo";
                                  link.click();
                                }}
                              >
                                Download
                              </Button>
                              {item.design && (
                                <Button
                                  type="primary"
                                  onClick={() => handleView(item.design)}
                                >
                                  View
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Subtotal */}
                      <span className="font-bold text-slate-800 text-sm">
                        ₹{item.subtotal?.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <DollarOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Pricing Breakdown
                  </span>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  {[
                    ["Subtotal", selectedOrder.pricing?.subTotal],
                    ["Shipping", selectedOrder.pricing?.shippingCharge],
                    ["Tax", selectedOrder.pricing?.tax],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-slate-500">{label}</span>
                      <span className="text-slate-700">
                        ₹{val?.toLocaleString("en-IN") ?? 0}
                      </span>
                    </div>
                  ))}
                  <Divider className="my-2" />
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-800">Grand Total</span>
                    <span className="text-violet-700 text-base">
                      ₹
                      {selectedOrder.pricing?.grandTotal?.toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CreditCardOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Payment Info
                  </span>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Method</span>
                    <span className="font-medium text-slate-700">
                      {selectedOrder.payment?.method}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Status</span>
                    <Select
                      value={selectedOrder.payment?.status}
                      style={{ width: 180 }}
                      onChange={(value) =>
                        handleOrderUpdate({
                          payment: { status: value },
                        })
                      }
                    >
                      {Object.entries(paymentStatusConfig).map(([key, cfg]) => (
                        <Select.Option key={key} value={key}>
                          <div
                            className="flex items-center gap-2 px-2 py-1 rounded-md"
                            style={{ background: cfg.bg, color: cfg.color }}
                          >
                            {cfg.icon}
                            {cfg.text}
                          </div>
                        </Select.Option>
                      ))}
                    </Select>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Order ID</span>
                    <span className="font-mono text-xs text-slate-600 truncate max-w-[200px]">
                      {selectedOrder.payment?.razorpay?.orderId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Payment ID</span>
                    <span className="font-mono text-xs text-slate-600 truncate max-w-[200px]">
                      {selectedOrder.payment?.razorpay?.paymentId}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shipment */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TruckOutlined className="text-violet-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Shipment Status
                  </span>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <Badge
                    status={
                      selectedOrder.shipment?.status === "pending"
                        ? "warning"
                        : "processing"
                    }
                    text={
                      <span className="capitalize text-sm text-slate-600 font-medium">
                        {selectedOrder.shipment?.status}
                      </span>
                    }
                  />
                  {selectedOrder.shipment?.tracking?.length === 0 && (
                    <p className="text-xs text-slate-400 mt-2">
                      No tracking events yet
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Drawer>

        <style>{`
        .orders-table .ant-table-thead > tr > th {
          background: #f8fafc !important;
          color: #64748b !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          border-bottom: 1px solid #e2e8f0 !important;
          padding: 14px 16px !important;
        }
        .orders-table .ant-table-tbody > tr > td {
          border-bottom: 1px solid #f1f5f9 !important;
          padding: 14px 16px !important;
        }
        .orders-table .ant-table-tbody > tr:last-child > td {
          border-bottom: none !important;
        }
        .ant-pagination-item-active {
          background: #7c3aed !important;
          border-color: #7c3aed !important;
        }
        .ant-pagination-item-active a {
          color: #fff !important;
        }
      `}</style>
      </div>
      <Modal
        title="Custom Card Design Details"
        open={openModal}
        onCancel={() => setOpenModal(false)}
        footer={null}
        width={700}
      >
        {selectedDesign && (
          <>
            <Descriptions bordered column={2} size="small">
              <Descriptions.Item label="Title">
                {selectedDesign.title}
              </Descriptions.Item>

              <Descriptions.Item label="Subtitle">
                {selectedDesign.subtitle}
              </Descriptions.Item>

              <Descriptions.Item label="QR URL">
                {selectedDesign.qrUrl}
              </Descriptions.Item>

              <Descriptions.Item label="Card Color">
                <Tag color={selectedDesign.cardColor}>
                  {selectedDesign.cardColor}
                </Tag>
              </Descriptions.Item>

              <Descriptions.Item label="QR Color">
                <Tag color={selectedDesign.qrColor}>
                  {selectedDesign.qrColor}
                </Tag>
              </Descriptions.Item>

              <Descriptions.Item label="Text Color">
                <Tag color={selectedDesign.txtColor}>
                  {selectedDesign.txtColor}
                </Tag>
              </Descriptions.Item>

              <Descriptions.Item label="Details" span={2}>
                {selectedDesign.details}
              </Descriptions.Item>
            </Descriptions>

            <div style={{ marginTop: 20, display: "flex", gap: 20 }}>
              {selectedDesign.frontImage && (
                <div>
                  <p>Front Card</p>
                  <Image
                    width={180}
                    src={`${import.meta.env.VITE_API_BASE_URL}${selectedDesign.frontImage}`}
                  />
                </div>
              )}

              {selectedDesign.backImage && (
                <div>
                  <p>Back Card</p>
                  <Image
                    width={180}
                    src={`${import.meta.env.VITE_API_BASE_URL}${selectedDesign.backImage}`}
                  />
                </div>
              )}
            </div>

            <div style={{ marginTop: 20, display: "flex", gap: 20 }}>
              {selectedDesign.frontLogo && (
                <div>
                  <p>Front Logo</p>
                  <Image
                    width={80}
                    src={`${import.meta.env.VITE_API_BASE_URL}${selectedDesign.frontLogo}`}
                  />
                </div>
              )}

              {selectedDesign.backLogo && (
                <div>
                  <p>Back Logo</p>
                  <Image
                    width={80}
                    src={`${import.meta.env.VITE_API_BASE_URL}${selectedDesign.backLogo}`}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
