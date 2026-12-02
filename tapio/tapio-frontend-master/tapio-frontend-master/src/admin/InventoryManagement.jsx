import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Space,
  Card,
  Row,
  Col,
} from "antd";
import { PlusOutlined, MinusOutlined, SearchOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventory,
  updateInventoryStock,
} from "../store/slices/inventory.slice";

const { Option } = Select;

const InventoryManagement = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const { list, loading } = useSelector((state) => state.inventory);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // 🔄 Load inventory (current stock only)
  useEffect(() => {
    if (!list.length) {
      dispatch(fetchInventory());
    }
  }, [dispatch, list.length]);

  // 🔍 Search filter
  // 🔍 Search filter (SAFE)
  const filteredData = (list || []).filter((item) => {
    const productName = item?.product?.name ?? "";
    const productCode = item?.product?.product_Code ?? "";

    return (
      productName.toLowerCase().includes(searchText.toLowerCase()) ||
      productCode.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  // ➕➖ Open modal
  const openInventoryModal = (product, type) => {
    setSelectedProduct(product);
    setIsModalOpen(true);

    form.setFieldsValue({
      product: product._id,
      productName: product.name,
      type,
      quantity: 1,
      note: "",
    });
  };

  // ✅ Submit (SINGLE API)
  const handleSubmit = async (values) => {
    const payload = {
      product: values.product,
      type: values.type, // ADD | REDUCE
      quantity: Number(values.quantity),
      note: values.note,
    };

    await dispatch(updateInventoryStock(payload));
    dispatch(fetchInventory());

    setIsModalOpen(false);
    setSelectedProduct(null);
    form.resetFields();
  };

  // 📋 Table columns
  const columns = [
    {
      title: "Product Code",
      dataIndex: "product",
      render: (p) => <strong>{p?.product_Code}</strong>,
    },
    {
      title: "Product",
      dataIndex: "product",
      render: (p) => p?.name,
    },
    {
      title: "Current Stock",
      dataIndex: "quantity",
      render: (qty) => (
        <span
          style={{
            fontWeight: "bold",
            color: qty === 0 ? "red" : "green",
          }}
        >
          {qty}
        </span>
      ),
    },
    {
      title: "note",
      dataIndex: "note",
    },
    {
      title: "Action",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => openInventoryModal(record.product, "ADD")}
          >
            Add
          </Button>
          <Button
            size="small"
            danger
            icon={<MinusOutlined />}
            onClick={() => openInventoryModal(record.product, "REDUCE")}
          >
            Reduce
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="!p-6 !bg-gray-50 !min-h-screen">
      <div className="!max-w-7xl !mx-auto">
        <h1 className="!text-3xl !font-bold !mb-6">Inventory Management</h1>

        {/* 🔍 Search */}
        <Card className="!mb-6">
          <Input
            placeholder="Search product name or code"
            prefix={<SearchOutlined />}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </Card>

        {/* 📋 Inventory Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey={(row) => row.product._id}
            loading={loading}
            pagination={{ pageSize: 10 }}
          />
        </Card>

        {/* ➕➖ Modal */}
        <Modal
          title="Update Inventory"
          open={isModalOpen}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedProduct(null);
            form.resetFields();
          }}
          footer={null}
        >
          <Form layout="vertical" form={form} onFinish={handleSubmit}>
            <Form.Item label="Product" name="productName">
              <Input disabled />
            </Form.Item>

            <Form.Item name="product" hidden>
              <Input />
            </Form.Item>

            <Form.Item label="Action" name="type">
              <Select disabled>
                <Option value="ADD">Add</Option>
                <Option value="REDUCE">Reduce</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Quantity"
              name="quantity"
              rules={[{ required: true, message: "Enter quantity" }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item label="Note" name="note">
              <Input.TextArea rows={3} />
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              Submit
            </Button>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default InventoryManagement;
