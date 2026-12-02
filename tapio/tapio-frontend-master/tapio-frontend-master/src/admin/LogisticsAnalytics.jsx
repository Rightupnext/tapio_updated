import React from "react";
import { Card, Row, Col, Table, Select, Tag, Avatar, Button } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
const kpis = [
  {
    title: "Total Orders",
    value: "12,450",
    change: "+8.5%",
    subtitle: "vs last period",
    color: "blue",
    icon: "📦",
    border: "bg-blue-500",
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "Orders Delivered",
    value: "11,892",
    change: "+12.2%",
    subtitle: "vs last period",
    color: "green",
    icon: "✅",
    border: "bg-green-500",
    iconBg: "bg-green-100 text-green-600",
  },
  {
    title: "In Transit",
    value: "458",
    change: "-0.4%",
    subtitle: "vs last period",
    color: "gray",
    icon: "🚚",
    border: "bg-orange-400",
    iconBg: "bg-orange-100 text-orange-500",
  },
  {
    title: "Delayed Orders",
    value: "86",
    change: "+2.1%",
    subtitle: "vs last period",
    color: "red",
    icon: "⏰",
    border: "bg-red-500",
    iconBg: "bg-red-100 text-red-500",
  },
  {
    title: "Success Rate",
    value: "98.4%",
    change: "+0.8%",
    subtitle: "vs last period",
    color: "green",
    icon: "%",
    border: "bg-blue-500",
    iconBg: "bg-blue-100 text-blue-600",
  },
];

const lineData = [
  { day: "Mon", total: 600, delivered: 500 },
  { day: "Tue", total: 900, delivered: 750 },
  { day: "Wed", total: 1200, delivered: 1050 },
  { day: "Thu", total: 1150, delivered: 1000 },
  { day: "Fri", total: 1500, delivered: 1350 },
  { day: "Sat", total: 1600, delivered: 1450 },
  { day: "Sun", total: 1800, delivered: 1650 },
];

const pieData = [
  { name: "Delivered", value: 85 },
  { name: "In Transit", value: 12 },
  { name: "Delayed", value: 2 },
  { name: "Cancelled", value: 1 },
];

const pieColors = ["#16a34a", "#facc15", "#ef4444", "#9ca3af"];
const columns = [
  { title: "ORDER ID", dataIndex: "id" },
  { title: "CUSTOMER", dataIndex: "customer" },
  {
    title: "PARTNER",
    dataIndex: "partner",
    render: (p) => (
      <div className="flex items-center gap-2">
        <Avatar src={p.avatar} />
        {p.name}
      </div>
    ),
  },
  { title: "ROUTE", dataIndex: "route" },
  {
    title: "STATUS",
    dataIndex: "status",
    render: (s) => (
      <Tag
        color={
          s === "Delivered" ? "green" : s === "In Transit" ? "orange" : "red"
        }
      >
        {s}
      </Tag>
    ),
  },
  { title: "ETA", dataIndex: "eta" },
];

const orders = [
  {
    key: 1,
    id: "#ORD-8821",
    customer: "Cameron W.",
    partner: { name: "Mike R.", avatar: "https://i.pravatar.cc/40?img=1" },
    route: "Brooklyn → Queens",
    status: "In Transit",
    eta: "14:30",
  },
  {
    key: 2,
    id: "#ORD-8820",
    customer: "Sarah Connor",
    partner: { name: "Jenny T.", avatar: "https://i.pravatar.cc/40?img=2" },
    route: "Manhattan → Bronx",
    status: "Delivered",
    eta: "13:45",
  },
];

export default function LogisticsAnalytics() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Logistics Overview
          </h2>
          <p className="text-gray-500 text-sm">
            Real-time delivery partner & order tracking analytics
          </p>
        </div>

        <div className="flex gap-2">
          <Select size="middle" defaultValue="All Partners" />
          <Select size="middle" defaultValue="All Statuses" />
          <Select size="middle" defaultValue="All Cities" />
          <Select size="middle" defaultValue="Last 7 Days" />
        </div>
      </div>

      {/* KPI CARDS */}
      <Row gutter={[18, 18]}>
        {kpis.map((k, i) => (
          <Col xs={24} md={12} lg={8} key={i}>
            <div className="relative bg-white rounded-xl shadow-sm overflow-hidden">
              {/* TOP BORDER */}
              <div className={`h-1 w-full ${k.border}`} />

              <div className="p-5">
                {/* HEADER */}
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-500 font-medium">{k.title}</p>

                  {/* ICON */}
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-semibold ${k.iconBg}`}
                  >
                    {k.icon}
                  </div>
                </div>

                {/* VALUE */}
                <h2 className="text-2xl font-bold text-gray-900 mt-3">
                  {k.value}
                </h2>

                {/* FOOTER */}
                <div className="flex items-center gap-2 mt-2 text-xs">
                  <span
                    className={`font-semibold ${
                      k.change.startsWith("+")
                        ? "text-green-600"
                        : "text-gray-400"
                    }`}
                  >
                    {k.change.startsWith("+") ? "↗" : "–"} {k.change}
                  </span>

                  <span className="text-gray-400">{k.subtitle}</span>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* CHARTS */}
      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card title="Order Volume vs Delivered" className="rounded-xl">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area dataKey="delivered" fill="#16a34a22" stroke="none" />
                <Line dataKey="delivered" stroke="#16a34a" strokeWidth={3} />
                <Line dataKey="total" stroke="#94a3b8" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Status Distribution" className="rounded-xl">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={70}
                  outerRadius={100}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={pieColors[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* TABLE + ACTIVITY */}
      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card
            title="Live Order Tracking"
            extra={<Button type="link">View All</Button>}
          >
            <Table columns={columns} dataSource={orders} pagination={false} />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Partner Activity">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Mike Ross</span>
                <span className="text-gray-400">2m ago</span>
              </div>
              <div className="flex justify-between">
                <span>Jenny T.</span>
                <span className="text-gray-400">5m ago</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
