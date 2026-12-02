import {
  Card,
  Row,
  Col,
  Table,
  Tag,
  Button,
  Avatar,
  DatePicker,
  Space,
} from "antd";
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Area,
} from "recharts";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalytics } from "../store/slices/analytics.slice";
const { RangePicker } = DatePicker;

const pieColors = ["#00a63e", "#ffd700", "#ff7f50"];

const statusTag = (status) => {
  const map = {
    Completed: "green",
    Pending: "gold",
    Cancelled: "red",
  };
  return <Tag color={map[status]}>{status}</Tag>;
};

export const ordersColumns = [
  {
    title: "ORDER ID",
    dataIndex: "orderId",
    key: "orderId",
    render: (id) => <span className="font-semibold">{id}</span>,
  },
  {
    title: "CUSTOMER",
    dataIndex: "customer",
    key: "customer",
    render: (user) => (
      <div className="flex items-center gap-3">
        <Avatar src={user.avatar} />
        <span className="font-medium">{user.name}</span>
      </div>
    ),
  },
  {
    title: "DATE",
    dataIndex: "date",
    key: "date",
    className: "text-gray-500",
  },
  {
    title: "AMOUNT",
    dataIndex: "amount",
    key: "amount",
    render: (val) => <span className="font-semibold">₹{val}</span>,
  },
  {
    title: "STATUS",
    dataIndex: "status",
    key: "status",
    render: statusTag,
  },
];

const userActivity = [
  {
    name: "John Doe",
    role: "New User",
    time: "2 mins ago",
    initials: "JD",
    color: "bg-green-500",
  },
  {
    name: "Emily King",
    role: "Returning",
    time: "15 mins ago",
    initials: "EK",
    color: "bg-yellow-500",
  },
  {
    name: "Mike P.",
    role: "VIP",
    time: "1 hour ago",
    initials: "MP",
    color: "bg-gray-400",
  },
  {
    name: "Anna S.",
    role: "New User",
    time: "3 hours ago",
    initials: "AS",
    color: "bg-green-400",
  },
];

export default function Analytics() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((s) => s.analytics);
  const [dateRange, setDateRange] = useState([
    dayjs().subtract(7, "day"),
    dayjs(),
  ]);
  useEffect(() => {
  if (!dateRange || dateRange.length !== 2) return;

  const from = dateRange[0].startOf("day").toISOString();
  const to = dateRange[1].endOf("day").toISOString();

  dispatch(fetchAnalytics({ params: { from, to } }));
  console.log("from, to",from, to)
}, [dateRange]);
  console.log("data", data);
  const summaryCards = [
    {
      title: "Total Users",
      value: data.totalUsers,
      change: "+12.5%",
      subtitle: "vs last month",
      icon: <UserOutlined />,
      iconBg: "bg-green-100 text-green-600",
      border: "from-green-500 to-green-500",
      trendColor: "text-green-600",
    },
    {
      title: "Total Orders",
      value: data.totalOrders,
      change: "+5.2%",
      subtitle: "vs last month",
      icon: <ShoppingCartOutlined />,
      iconBg: "bg-orange-100 text-orange-500",
      border: "from-green-500 to-green-500",
      trendColor: "text-green-600",
    },
    {
      title: "Revenue",
      value: `₹${data.totalRevenue}`,
      change: "+8.4%",
      subtitle: "vs last month",
      icon: <DollarOutlined />,
      iconBg: "bg-green-100 text-green-600",
      border: "from-green-500 to-green-500",
      trendColor: "text-green-600",
    },
    {
      title: "Inventory Value",
      value: `₹${data.inventoryValue}`,
      change: "Low Stock",
      subtitle: "(12 items)",
      icon: <InboxOutlined />,
      iconBg: "bg-orange-100 text-orange-500",
      border: "from-green-500 to-green-500",
      trendColor: "text-orange-500",
    },
  ];
  
  const rangePresets = [
    {
      label: "Today",
      value: [dayjs(), dayjs()],
    },
    {
      label: "Last 7 Days",
      value: [dayjs().subtract(7, "day"), dayjs()],
    },
    {
      label: "Last 30 Days",
      value: [dayjs().subtract(30, "day"), dayjs()],
    },
    {
      label: "This Month",
      value: [dayjs().startOf("month"), dayjs().endOf("month")],
    },
  ];

  return (
    <div className="  ">
      {/* HEADER FILTER */}
      <div className="flex justify-end mb-4">
        <Space>
          <RangePicker
            value={dateRange}
            presets={rangePresets}
            onChange={(values) => setDateRange(values)}
            className="rounded-lg"
            allowClear={false}
          />
        </Space>
      </div>

      {/* KPI CARDS */}
      <Row gutter={[16, 16]}>
        {summaryCards.map((card, i) => (
          <Col xs={24} md={12} lg={6} key={i}>
            <div className="relative bg-white rounded-xl shadow-sm overflow-hidden">
              {/* TOP GREEN LINE */}
              <div className={`h-1 w-full bg-gradient-to-r ${card.border}`} />

              <div className="p-5">
                {/* HEADER */}
                <div className="flex justify-between items-start">
                  <p className="text-gray-500 text-sm font-medium">
                    {card.title}
                  </p>

                  {/* ICON */}
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconBg}`}
                  >
                    {card.icon}
                  </div>
                </div>

                {/* VALUE */}
                <h2 className="text-3xl font-bold text-gray-900 mt-3">
                  {card.value}
                </h2>

                {/* FOOTER */}
                <div className="flex items-center gap-2 mt-3 text-sm">
                  {card.change.startsWith("+") ? (
                    <span className="text-green-600 font-semibold">
                      ↗ {card.change}
                    </span>
                  ) : (
                    <span className="text-orange-500 font-semibold flex items-center gap-1">
                      ⚠ {card.change}
                    </span>
                  )}

                  <span className="text-gray-400">{card.subtitle}</span>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* CHARTS */}
      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card
            title="Sales & Orders Overview"
            className="rounded-xl shadow-sm"
            extra={
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="w-2 h-2 rounded-full bg-green-600" />
                  Revenue
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  Orders
                </span>
              </div>
            }
          >
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={data.salesChart}>
                {/* GRID */}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f0f0f0"
                />

                {/* AXES */}
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}k`}
                />

                {/* TOOLTIP */}
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />

                {/* AREA FILL (Revenue) */}
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00a63e" stopOpacity={0.25} />
                    <stop
                      offset="100%"
                      stopColor="#00a63e"
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                </defs>

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="none"
                  fill="url(#revenueFill)"
                />

                {/* LINES */}
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#00a63e"
                  strokeWidth={3}
                  dot={false}
                />

                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#ffd700"
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title="Product Distribution"
            className="rounded-xl shadow-sm"
            bodyStyle={{ padding: "16px" }}
          >
            {/* CHART */}
            <div className="relative">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={data.categoryWiseSales}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={2}
                  >
                    {data.categoryWiseSales.map((_, index) => (
                      <Cell
                        key={index}
                        fill={pieColors[index]}
                        cornerRadius={6}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* CENTER TEXT */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <h2 className="text-2xl font-bold text-gray-900">
                  {data.categoryWiseSales.length}
                </h2>
                <p className="text-sm text-gray-400">Products</p>
              </div>
            </div>

            {/* LEGEND */}
            <div className="flex justify-center gap-6 mt-4">
              {data.categoryWiseSales.map((item, i) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-sm text-gray-500"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: pieColors[i] }}
                  />
                  {item.name}
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
      {/* TABLES */}
      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card
            title="Recent Orders"
            extra={<Button type="link">View All</Button>}
            className="rounded-xl shadow-sm"
          >
            <Table
              columns={ordersColumns}
              dataSource={data.recentOrders.map((item, i) => ({
                key: i,
                ...item,
              }))}
              pagination={false}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="User Activity" className="rounded-xl shadow-sm">
            <div className="divide-y">
              {userActivity.map((user, i) => (
                <div key={i} className="flex items-center justify-between py-4">
                  {/* LEFT */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold ${user.color}`}
                    >
                      {user.initials}
                    </div>

                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.role}</p>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-3 text-gray-400 text-xs">
                    <span>{user.time}</span>
                    <span className="text-lg">💻</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
