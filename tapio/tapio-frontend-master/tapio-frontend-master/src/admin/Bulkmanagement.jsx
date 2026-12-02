import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Tag,
  Button,
  Drawer,
  Avatar,
  Badge,
  Empty,
  Spin,
  Tooltip,
} from "antd";
import {
  EyeOutlined,
  ReloadOutlined,
  CreditCardOutlined,
  ShopOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import {
  getAllBulkOrders,
  getBulkOrderById,
  resetOrderDetailState,
} from "../store/slices/bulkOrderSlice";

const STATUS_COLOR = {
  pending: { color: "gold", bg: "bg-amber-50", text: "text-amber-700" },
  processing: { color: "blue", bg: "bg-blue-50", text: "text-blue-700" },
  completed: { color: "green", bg: "bg-emerald-50", text: "text-emerald-700" },
  cancelled: { color: "red", bg: "bg-red-50", text: "text-red-700" },
};

const TYPE_COLOR = {
  bulk: "purple",
  single: "cyan",
};

export default function BulkManagement() {
  const dispatch = useDispatch();
  const { orders, ordersLoading, orderDetail, orderDetailLoading } =
    useSelector((s) => s.bulkOrder);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    dispatch(getAllBulkOrders());
  }, [dispatch]);

  const handleView = (id) => {
    console.log("Viewing order id:", id);
    setSelectedId(id);
    dispatch(getBulkOrderById({ id }));
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedId(null);
    dispatch(resetOrderDetailState());
  };

  const columns = [
    {
      title: "#",
      key: "index",
      width: 52,
      render: (_, __, i) => (
        <span className="text-xs text-gray-400 font-mono">{i + 1}</span>
      ),
    },
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
      render: (id) => (
        <Tooltip title={id}>
          <span className="font-mono text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md cursor-default select-all">
            {id?.slice(-8).toUpperCase()}
          </span>
        </Tooltip>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      filters: [
        { text: "Bulk", value: "bulk" },
        { text: "Single", value: "single" },
      ],
      onFilter: (v, r) => r.type === v,
      render: (type) => (
        <Tag
          color={TYPE_COLOR[type] ?? "default"}
          className="capitalize font-medium"
        >
          {type}
        </Tag>
      ),
    },
    {
      title: "Qty",
      dataIndex: "qty",
      key: "qty",
      sorter: (a, b) => a.qty - b.qty,
      render: (qty) => (
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-gray-700">
          <CreditCardOutlined className="text-indigo-400" />
          {qty}
        </span>
      ),
    },
    
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: Object.keys(STATUS_COLOR).map((s) => ({ text: s, value: s })),
      onFilter: (v, r) => r.status === v,
      render: (status) => {
        const s = STATUS_COLOR[status] ?? {
          color: "default",
          bg: "bg-gray-50",
          text: "text-gray-600",
        };
        return (
          <Badge
            color={s.color}
            text={
              <span className={`capitalize text-sm font-medium ${s.text}`}>
                {status}
              </span>
            }
          />
        );
      },
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      render: (d) => (
        <span className="text-sm text-gray-500">
          {d
            ? new Date(d).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—"}
        </span>
      ),
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 90,
      render: (_, r) => (
        <Button
          type="primary"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => handleView(r.id)}
          className="bg-indigo-600 hover:bg-indigo-700 border-none rounded-lg text-xs font-semibold"
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Bulk Orders
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage and review all NFC card orders
          </p>
        </div>
        <Button
          icon={<ReloadOutlined />}
          onClick={() => dispatch(getAllBulkOrders())}
          loading={ordersLoading}
          className="rounded-lg border-gray-300 text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-medium"
        >
          Refresh
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <Table
          dataSource={orders}
          columns={columns}
          rowKey="id"
          loading={ordersLoading}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: 800 }}
          locale={{ emptyText: <Empty description="No orders found" /> }}
          rowClassName="hover:bg-indigo-50/40 transition-colors"
          className="bulk-table"
        />
      </div>

      {/* Detail Drawer */}
      <Drawer
        title={
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <CreditCardOutlined className="text-indigo-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-base leading-none">
                Order Details
              </div>
              {orderDetail && (
                <div className="font-mono text-xs text-gray-400 mt-0.5">
                  {orderDetail._id?.slice(-12).toUpperCase()}
                </div>
              )}
            </div>
          </div>
        }
        open={drawerOpen}
        onClose={handleDrawerClose}
        width={500}
      >
        {orderDetailLoading ? (
          <div className="flex items-center justify-center h-64">
            <Spin size="large" />
          </div>
        ) : orderDetail ? (
          <div className="divide-y divide-gray-100">
            {/* Overview */}
            <div className="px-6 py-4 space-y-2">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                Overview
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Type</span>
                <Tag
                  color={TYPE_COLOR[orderDetail.type] ?? "default"}
                  className="capitalize font-semibold rounded-full"
                >
                  {orderDetail.type}
                </Tag>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Status</span>
                <Badge
                  color={STATUS_COLOR[orderDetail.status]?.color ?? "default"}
                  text={
                    <span className="capitalize text-sm font-medium text-gray-600">
                      {orderDetail.status}
                    </span>
                  }
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Quantity</span>
                <span className="text-sm font-semibold text-gray-700">
                  {orderDetail.qty} cards
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Created</span>
                <span className="text-xs text-gray-400">
                  {new Date(orderDetail.createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>

            {/* Customer */}
            <div className="px-6 py-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                Customer
              </p>
              <div className="flex items-center gap-3">
                <Avatar
                  size={40}
                  className="bg-indigo-100 text-indigo-700 font-bold text-base flex-shrink-0"
                >
                  {orderDetail.user?.name?.[0]?.toUpperCase()}
                </Avatar>
                <div>
                  <p className="font-semibold text-gray-800 text-sm leading-none">
                    {orderDetail.user?.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <MailOutlined /> {orderDetail.user?.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Designs */}
            {orderDetail.design && (
              <div className="px-6 py-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                  Card Designs
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Front", src: orderDetail.design.frontImage },
                    { label: "Back", src: orderDetail.design.backImage },
                  ].map(({ label, src }) => (
                    <div
                      key={label}
                      className="rounded-lg border border-gray-100 overflow-hidden"
                    >
                      <img
                        src={`${import.meta.env.VITE_API_BASE_URL}${src}`}
                        alt={label}
                        className="w-full h-24 object-cover bg-gray-50"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <p className="text-center text-xs text-gray-400 py-1.5 bg-gray-50 border-t border-gray-100">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cards List */}
            {orderDetail.cards?.length > 0 && (
              <div className="px-6 py-4">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                  Cards ({orderDetail.cards.length})
                </p>
                <div className="space-y-3">
                  {orderDetail.cards.map((card, i) => (
                    <div
                      key={card._id ?? i}
                      className="bg-gray-50 rounded-xl p-3 border border-gray-100"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar
                          size={32}
                          className="bg-indigo-100 text-indigo-700 font-bold text-xs flex-shrink-0"
                        >
                          {card.name?.[0]?.toUpperCase() ?? "#"}
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold text-gray-800 leading-none">
                            {card.name ?? (
                              <span className="text-gray-400 italic">
                                No name
                              </span>
                            )}
                          </p>
                          {card.route && (
                            <p className="text-xs text-gray-400 font-mono mt-0.5">
                              /{card.route}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                        {card.phone && (
                          <span className="flex items-center gap-1">
                            <PhoneOutlined /> {card.phone}
                          </span>
                        )}
                        {card.email && (
                          <span className="flex items-center gap-1">
                            <MailOutlined /> {card.email}
                          </span>
                        )}
                        {card.company && (
                          <span className="flex items-center gap-1">
                            <ShopOutlined /> {card.company}
                          </span>
                        )}
                        {card.address && (
                          <span className="flex items-center gap-1">
                            <EnvironmentOutlined /> {card.address}
                          </span>
                        )}
                        {card.website && (
                          <span className="flex items-center gap-1 col-span-2">
                            <GlobalOutlined /> {card.website}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Column Mapping */}
            {orderDetail.columnMapping &&
              Object.keys(orderDetail.columnMapping).length > 0 && (
                <div className="px-6 py-4">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                    Column Mapping
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(orderDetail.columnMapping).map(
                      ([col, field]) => (
                        <span
                          key={col}
                          className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600"
                        >
                          {col}
                          <span className="text-gray-300">→</span>
                          <span className="font-mono text-gray-800">
                            {field}
                          </span>
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <Empty description="No data found" />
          </div>
        )}
      </Drawer>
    </div>
  );
}
