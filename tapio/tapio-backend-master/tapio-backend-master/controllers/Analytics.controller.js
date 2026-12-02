const Order = require("../models/Order.model");
const User = require("../models/user");
const Product = require("../models/Product.model");
const jwt = require("jsonwebtoken");

exports.getAnalytics = async (req, res) => {
  try {
    /* ───────── DATE FILTER ───────── */
    const { from, to } = req.query;

    const startDate = from ? new Date(from) : new Date("2000-01-01");
    const endDate = to ? new Date(to) : new Date();

    console.log("Analytics Request - From:", from, "To:", to);

    /* ───────── PREVIOUS PERIOD ───────── */
    const diffTime = endDate - startDate;
    const prevStart = new Date(startDate.getTime() - diffTime);
    const prevEnd = new Date(startDate);

    const calcGrowth = (current, prev) => {
      if (prev === 0) return current > 0 ? 100 : 0;
      return Number((((current - prev) / prev) * 100).toFixed(1));
    };

    /* ───────── JWT USER (OPTIONAL) ───────── */
    const token = req.headers.authorization?.split(" ")[1];
    let decodedUser = null;

    if (token) {
      try {
        decodedUser = jwt.verify(token, process.env.JWT_SECRET);
      } catch (err) {
        console.log("Invalid token");
      }
    }

    /* ───────── USERS ───────── */
    const totalUsers = await User.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate },
    });

    const prevUsers = await User.countDocuments({
      createdAt: { $gte: prevStart, $lte: prevEnd },
    });

    /* ───────── ORDERS + REVENUE ───────── */
    const [orderStats] = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate, $lte: endDate } } },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$pricing.grandTotal" },
        },
      },
    ]);

    const [prevOrderStats] = await Order.aggregate([
      { $match: { createdAt: { $gte: prevStart, $lte: prevEnd } } },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$pricing.grandTotal" },
        },
      },
    ]);

    const totalOrders = orderStats?.totalOrders || 0;
    const totalRevenue = orderStats?.totalRevenue || 0;

    const prevOrders = prevOrderStats?.totalOrders || 0;
    const prevRevenue = prevOrderStats?.totalRevenue || 0;

    /* ───────── SALES CHART ───────── */
    const salesData = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate, $lte: endDate } } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$pricing.grandTotal" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    const monthMap = [
      "", "Jan", "Feb", "Mar", "Apr", "May",
      "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const formattedSales = salesData.map((item) => ({
      month: monthMap[item._id],
      revenue: item.revenue,
      orders: item.orders,
    }));

    /* ───────── PIE DATA ───────── */
    const categoryData = await Order.aggregate([
      { $match: { createdAt: { $gte: startDate, $lte: endDate } } },
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $lookup: {
          from: "categories",
          localField: "product.category",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: "$category" },
      {
        $group: {
          _id: "$category.name",
          value: { $sum: "$items.quantity" },
        },
      },
    ]);

    const pieData = categoryData.map((c) => ({
      name: c._id,
      value: c.value,
    }));

    /* ───────── RECENT ORDERS ───────── */
    const recentOrders = await Order.find({
      createdAt: { $gte: startDate, $lte: endDate },
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name role");

    const orders = recentOrders.map((o) => ({
      orderId: o.orderNumber,
      customer: { name: o.user?.name || "Guest" },
      date: o.createdAt.toDateString(),
      amount: Number(o.pricing?.grandTotal?.toFixed(2)),
      status: o.orderStatus,
    }));

    /* ───────── USER ACTIVITY (NEW) ───────── */
    const getTimeAgo = (date) => {
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);

  if (seconds < 60) return `${seconds} sec ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min${minutes > 1 ? "s" : ""} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr${hours > 1 ? "s" : ""} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;

  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;

  const years = Math.floor(days / 365);
  return `${years} year${years > 1 ? "s" : ""} ago`;
};

    const getColor = (role) => {
      if (role === "admin") return "bg-red-500";
      if (role === "vip") return "bg-yellow-500";
      return "bg-green-500";
    };

    const userActivity = recentOrders.map((o) => {
      const name = o.user?.name || "Guest";

      return {
        name,
        role: o.user?.role || "Customer",
        time: getTimeAgo(o.createdAt),
        initials: name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase(),
        color: getColor(o.user?.role),
      };
    });

    /* ───────── INVENTORY ───────── */
    const [inventory] = await Product.aggregate([
      {
        $group: {
          _id: null,
          inventoryValue: {
            $sum: {
              $multiply: ["$currentStock", "$price.customer_price"],
            },
          },
        },
      },
    ]);

    /* ───────── RESPONSE ───────── */
    res.json({
      summaryCards: [
        {
          title: "Total Users",
          value: totalUsers,
          change: calcGrowth(totalUsers, prevUsers),
        },
        {
          title: "Total Orders",
          value: totalOrders,
          change: calcGrowth(totalOrders, prevOrders),
        },
        {
          title: "Revenue",
          value: totalRevenue,
          change: calcGrowth(totalRevenue, prevRevenue),
        },
        {
          title: "Inventory Value",
          value: inventory?.inventoryValue || 0,
          change: 0,
        },
      ],
      salesData: formattedSales,
      pieData,
      orders,
      userActivity, // ✅ NEW FIELD
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Analytics Error" });
  }
};