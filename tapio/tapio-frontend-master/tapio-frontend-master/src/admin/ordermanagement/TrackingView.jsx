import { Card, Progress, Tag, Steps, Button } from "antd";
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  TruckOutlined,
  WarningOutlined,
  InboxOutlined,
  SendOutlined,
  HomeOutlined,
} from "@ant-design/icons";

const statusIconMap = {
  "Order Placed": <InboxOutlined />,
  "Pickup Scheduled": <ClockCircleOutlined />,
  "Picked Up": <TruckOutlined />,
  "In Transit": <SendOutlined />,
  "Out for Delivery": <EnvironmentOutlined />,
  "Delivered": <HomeOutlined />,
};

function TrackingView({ order, statusConfig }) {
  const completedSteps = order.tracking.filter(t => t.completed).length;
  const progress = Math.round(
    (completedSteps / order.tracking.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-5 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-xl font-bold">{order.orderId}</h3>
            <p className="text-sm text-gray-600">AWB: {order.awb}</p>
          </div>
          <Tag
            color={statusConfig[order.status].color}
            icon={statusConfig[order.status].icon}
            className="px-4 py-2 text-base"
          >
            {statusConfig[order.status].text}
          </Tag>
        </div>

        <Progress
          percent={progress}
          strokeColor={{ "0%": "#f97316", "100%": "#ea580c" }}
          trailColor="#fef3c7"
        />

        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
          <div>
            <p className="text-gray-600">Courier Partner</p>
            <p className="font-semibold flex items-center gap-1">
              <TruckOutlined /> {order.courier}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Expected Delivery</p>
            <p className="font-semibold">{order.estimatedDelivery}</p>
          </div>
        </div>
      </div>

      {/* HORIZONTAL TRACKING */}
      <Card title="Shipment Journey" size="small">
        <Steps
          current={completedSteps - 1}
          responsive
          items={order.tracking.map((step) => ({
            title: step.status,
            status: step.completed ? "finish" : "wait",
            icon: step.completed ? (
              <CheckCircleFilled className="text-green-500 text-xl" />
            ) : (
              <div className="text-gray-400 text-xl">
                {statusIconMap[step.status]}
              </div>
            ),
            description: (
              <div className="text-xs text-gray-500">
                {step.location && (
                  <p className="flex items-center gap-1">
                    <EnvironmentOutlined /> {step.location}
                  </p>
                )}
                {step.time && <p>{step.time}</p>}
              </div>
            ),
          }))}
        />
      </Card>

      {/* SUPPORT */}
      <Card size="small" className="bg-blue-50">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Need Help?</p>
            <p className="font-semibold">
              Courier Support: {order.courierPhone}
            </p>
          </div>
          <Button type="primary" icon={<PhoneOutlined />}>
            Contact
          </Button>
        </div>
      </Card>

      {/* CANCELLED WARNING */}
      {order.status === "CANCELLED" && (
        <Card className="bg-red-50 border-red-200">
          <div className="flex gap-3">
            <WarningOutlined className="text-red-500 text-xl" />
            <div>
              <h4 className="font-bold text-red-700">Order Cancelled</h4>
              <p className="text-sm text-red-600">
                This shipment has been cancelled.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

export default TrackingView;
