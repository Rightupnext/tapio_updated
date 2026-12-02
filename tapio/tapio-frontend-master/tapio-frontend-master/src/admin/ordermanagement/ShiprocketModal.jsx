import React, { useState, useEffect } from "react";
import {
  Modal,
  InputNumber,
  Button,
  Divider,
  Row,
  Col,
  Typography,
  Card,
  Space,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { calculateShipping } from "../../store/slices/shiprocketSlice";

const { Text } = Typography;

export default function ShiprocketModal({ order, visible, onClose }) {
  const dispatch = useDispatch();

  // -----------------------------
  // Local State
  // -----------------------------
  const [dimensions, setDimensions] = useState({
    length: 10,
    breadth: 10,
    height: 10,
    weight: 2.5,
  });

  // -----------------------------
  // Redux State
  // -----------------------------
  const { cheapest, loading, error } = useSelector((state) => state.shiprocket);

  const shippingCharges = cheapest?.rate || 0;

  // -----------------------------
  // Reset on Order Change
  // -----------------------------
  useEffect(() => {
    if (order) {
      setDimensions({
        length: 10,
        breadth: 10,
        height: 10,
        weight: 2.5,
      });
    }
  }, [order]);

  // -----------------------------
  // Calculate Shipping (AUTO)
  // -----------------------------
  // useEffect(() => {
  //   if (!order) return;

  //   dispatch(
  //     calculateShipping({
  //       pickup_pincode: "600040", // warehouse pincode
  //       delivery_pincode: "641028", // must exist
  //       weight: dimensions.weight,
  //       length: dimensions.length,
  //       breadth: dimensions.breadth,
  //       height: dimensions.height,
  //       order_value: order.amount,
  //       cod: order.payment === "COD" ? 1 : 0,
  //     })
  //   );
  // }, [dimensions, order, dispatch]);

  // -----------------------------
  // Payload Generator
  // -----------------------------
  const generatePayload = () => {
    if (!order) return {};

    return {
      order_id: order.id,
      order_date: new Date().toISOString().slice(0, 19).replace("T", " "),
      pickup_location: "Warehouse A",

      billing_customer_name: order.customer,
      billing_address: order.address,
      billing_city: "Chennai",
      billing_state: "Tamil Nadu",
      billing_country: "India",
      billing_pincode: order.pincode,
      billing_phone: order.phone,

      shipping_is_billing: true,

      order_items: order.items.map((item, idx) => ({
        name: item.name,
        sku: `SKU${idx + 1}`,
        units: 1,
        selling_price: item.price,
        discount: 0,
        tax: 0,
      })),

      payment_method: order.payment === "COD" ? "COD" : "Prepaid",

      shipping_charges: shippingCharges,
      length: dimensions.length,
      breadth: dimensions.breadth,
      height: dimensions.height,
      weight: dimensions.weight,

      sub_total: order.amount + shippingCharges,
    };
  };

  return (
    <Modal
      centered
      open={visible}
      onCancel={onClose}
      title={`Ship Order: ${order?.id}`}
      width={1200}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="confirm"
          type="primary"
          disabled={loading || !cheapest}
          onClick={() => {
            console.log("Shiprocket Payload:", generatePayload());
            alert("Payload generated! Check console.");
            onClose();
          }}
        >
          Confirm & Generate Payload
        </Button>,
      ]}
    >
      {order && (
        <Row gutter={16}>
          {/* LEFT PANEL */}
          <Col span={12}>
            {/* Customer Info */}
            <Card title="Customer Information" size="small">
              <Text strong>Name:</Text> <Text>{order.customer}</Text>
              <br />
              <Text strong>Address:</Text> <Text>{order.address}</Text>
              <br />
              <Text strong>Phone:</Text> <Text>{order.phone}</Text>
              <br />
              <Text strong>Payment:</Text> <Text>{order.payment}</Text>
            </Card>

            <Divider />

            {/* Package Details */}
            <Card title="Package Details" size="small">
              <Space direction="vertical" style={{ width: "100%" }}>
                {["length", "breadth", "height", "weight"].map((field) => (
                  <Row key={field} align="middle" gutter={8}>
                    <Col span={8}>
                      <Text>
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </Text>
                    </Col>
                    <Col span={16}>
                      <InputNumber
                        value={dimensions[field]}
                        min={0}
                        style={{ width: "100%" }}
                        onChange={(v) =>
                          setDimensions({ ...dimensions, [field]: v })
                        }
                      />
                    </Col>
                  </Row>
                ))}
              </Space>
            </Card>

            <Divider />

            {/* Final Calculation */}
            <Card title="Final Calculation" size="small">
              <Row justify="space-between">
                <Text>Order Amount:</Text>
                <Text>₹{order.amount}</Text>
              </Row>

              <Row justify="space-between">
                <Text>Shipping Charges:</Text>
                <Text strong>
                  {loading ? "Calculating..." : `₹${shippingCharges}`}
                </Text>
              </Row>

              {error && <Text type="danger">{error}</Text>}

              <Divider />

              <Row justify="space-between">
                <Text strong>Total Amount:</Text>
                <Text strong style={{ color: "green" }}>
                  ₹{order.amount + shippingCharges}
                </Text>
              </Row>
            </Card>
          </Col>

          {/* RIGHT PANEL */}
          <Col span={12}>
            <Card title="API Payload Preview" size="small">
              <pre
                style={{
                  background: "#1f1f1f",
                  color: "#39d353",
                  padding: 12,
                  fontSize: 12,
                  maxHeight: 500,
                  overflow: "auto",
                }}
              >
                {JSON.stringify(generatePayload(), null, 2)}
              </pre>
            </Card>
          </Col>
        </Row>
      )}
    </Modal>
  );
}
