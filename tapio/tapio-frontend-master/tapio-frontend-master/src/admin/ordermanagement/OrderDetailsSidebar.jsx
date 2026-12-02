import {
  Drawer,
  Button,
  Card,
  Tag,
  Divider,
  Avatar,
  Popconfirm,
  Timeline,
  Image,
} from "antd";
import {
  CloseOutlined,
  StopOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

function OrderDetailsSidebar({ order, onClose, onCancel, statusConfig }) {
  return (
    <div className="fixed z-[9999] right-0 top-0 h-full w-[500px] bg-white shadow-2xl z-50 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between z-10">
        <div>
          <h3 className="text-xl font-bold">{order.orderId}</h3>
          <p className="text-sm text-gray-500">Shiprocket ID: {order.id}</p>
        </div>
        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={onClose}
          className="hover:bg-gray-100"
        />
      </div>

      <div className="p-6 space-y-6">
        {/* Status Badge */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-1">Current Status</p>
              <Tag
                color={statusConfig[order.status].color}
                icon={statusConfig[order.status].icon}
                className="text-base px-3 py-1"
              >
                {statusConfig[order.status].text}
              </Tag>
            </div>
            {order.canCancel && (
              <Popconfirm
                title="Cancel Shipment"
                description="Are you sure? This action cannot be undone."
                onConfirm={() => {
                  onCancel(order.id);
                  onClose();
                }}
                okText="Yes, Cancel"
                cancelText="No"
              >
                <Button danger icon={<StopOutlined />}>
                  Cancel Order
                </Button>
              </Popconfirm>
            )}
          </div>
        </div>

        {/* Customer Info */}
        <Card title="Customer Information" size="small">
          <div className="flex items-center gap-3 mb-3">
            <Avatar
              size={48}
              className="bg-gradient-to-br from-blue-500 to-indigo-600"
            >
              {order.customer[0]}
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-base">{order.customer}</p>
              <p className="text-sm text-gray-600">{order.phone}</p>
              <p className="text-sm text-gray-600">{order.email}</p>
            </div>
            <Button shape="circle" icon={<PhoneOutlined />} />
          </div>
        </Card>

        {/* Shipment Details */}
        <Card title="Shipment Details" size="small">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">AWB Number:</span>
              <span className="font-mono font-semibold">{order.awb}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Courier Partner:</span>
              <span className="font-semibold">{order.courier}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Mode:</span>
              <Tag color={order.payment === "Prepaid" ? "green" : "orange"}>
                {order.payment}
              </Tag>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Weight:</span>
              <span>{order.weight} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Dimensions:</span>
              <span>{order.dimensions} cm</span>
            </div>
            <Divider className="my-2" />
            <div className="flex justify-between">
              <span className="text-gray-600">Pickup Date:</span>
              <span>{order.pickupDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Est. Delivery:</span>
              <span className="font-semibold text-blue-600">
                {order.estimatedDelivery}
              </span>
            </div>
            {order.deliveredDate && (
              <div className="flex justify-between">
                <span className="text-gray-600">Delivered On:</span>
                <span className="font-semibold text-green-600">
                  {order.deliveredDate}
                </span>
              </div>
            )}
          </div>
        </Card>

        {/* Addresses */}
        <Card
          title={
            <span>
              <EnvironmentOutlined /> Pickup Address
            </span>
          }
          size="small"
        >
          <p className="text-sm">
            {order.pickupAddress.line1}, {order.pickupAddress.line2}
            <br />
            {order.pickupAddress.city}, {order.pickupAddress.state}{" "}
            {order.pickupAddress.pincode}
            <br />
            {order.pickupAddress.country}
          </p>
        </Card>

        <Card
          title={
            <span>
              <EnvironmentOutlined /> Delivery Address
            </span>
          }
          size="small"
        >
          <p className="text-sm">
            {order.deliveryAddress.line1}, {order.deliveryAddress.line2}
            <br />
            {order.deliveryAddress.city}, {order.deliveryAddress.state}{" "}
            {order.deliveryAddress.pincode}
            <br />
            {order.deliveryAddress.country}
          </p>
        </Card>

        {/* Order Items */}
        <Card title="Order Items" size="small">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center py-2 border-b last:border-0"
            >
              <div className="flex-1">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover cursor-pointer"
                  preview={{
                    mask: "Open",
                  }}
                />
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">
                  SKU: {item.sku} • Qty: {item.qty}
                </p>
              </div>
              <span className="font-semibold">₹{item.price}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t-2">
            <span>Total Amount</span>
            <span className="text-green-600">₹{order.amount}</span>
          </div>
        </Card>

        {/* Tracking Timeline */}
        <Card title="Tracking History" size="small">
          <Timeline
            items={order.tracking.map((step) => ({
              dot: step.completed ? (
                <CheckCircleOutlined className="text-green-500 text-lg" />
              ) : (
                <ClockCircleOutlined className="text-gray-400 text-lg" />
              ),
              color: step.completed ? "green" : "gray",
              children: (
                <div>
                  <p
                    className={`font-semibold ${
                      step.completed ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {step.status}
                  </p>
                  {step.location && (
                    <p className="text-xs text-gray-500">
                      <EnvironmentOutlined /> {step.location}
                    </p>
                  )}
                  {step.time && (
                    <p className="text-xs text-gray-400">{step.time}</p>
                  )}
                </div>
              ),
            }))}
          />
        </Card>
      </div>
    </div>
  );
}
export default OrderDetailsSidebar;
/* ===== Helper Components ===== */

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex justify-between text-sm mb-2">
      <span className="text-gray-600">{label}</span>
      <span className={`${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

function Address({ address }) {
  return (
    <p className="!text-sm">
      {address.line1}, {address.line2}
      <br />
      {address.city}, {address.state} {address.pincode}
      <br />
      {address.country}
    </p>
  );
}
