import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Upload,
  Switch,
  Popconfirm,
  Image,
  Select,
  Divider,
  Row,
  Col,
  Typography,
  Tag,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../store/slices/product.slice";
import { fetchCategories } from "../store/slices/category.slice";

const { Option } = Select;
const { Text } = Typography;
const PRODUCT_TYPES = [
  { label: "New Arrival", value: "new_arrival", color: "purple" },
  { label: "Best Seller", value: "best_seller", color: "orange" },
];
export default function ProductManagement() {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState("");

  const { list: products, loading } = useSelector((s) => s.products);
  const { list: categories } = useSelector((s) => s.categories);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [images, setImages] = useState([]);
  const wholesalePrice = Form.useWatch("wholesale_price", form) || 0;
  const customerPrice = Form.useWatch("customer_price", form) || 0;

  const wholesaleDiscount = Form.useWatch("wholesale_discount", form) || 0;
  const customerDiscount = Form.useWatch("customer_discount", form) || 0;
  const wholesaleDiscountAmount = (wholesalePrice * wholesaleDiscount) / 100;

  const customerDiscountAmount = (customerPrice * customerDiscount) / 100;

  const wholesaleFinalPrice = wholesalePrice - wholesaleDiscountAmount;

  const customerFinalPrice = customerPrice - customerDiscountAmount;
  useEffect(() => {
    if (!products.length) {
      dispatch(fetchProducts());
    }

    if (!categories.length) {
      dispatch(fetchCategories());
    }
  }, [dispatch, products.length, categories.length]);

  // -------------------------------
  // FILTERED DATA
  // -------------------------------
  const filteredProducts = products.filter((p) => {
    const searchLower = searchText.toLowerCase();
    return (
      p.name.toLowerCase().includes(searchLower) ||
      p.category?.name?.toLowerCase().includes(searchLower) ||
      p.unit?.toLowerCase().includes(searchLower)
    );
  });

  // -------------------------------
  // OPEN MODAL
  // -------------------------------
  const openModal = (record = null) => {
    setEditing(record);
    setOpen(true);

    if (record) {
      const v = record.variants?.[0] || {};

      form.setFieldsValue({
        name: record.name,
        category: record.category?._id,
        description: record.description,
        product_Code: record.product_Code,
        isActive: record.isActive,
        unit: record.unit,
        quantity: record.quantity,
        wholesale_price: record.price?.wholesale_price,
        customer_price: record.price?.customer_price,
        customer_discount: record.price?.customer_discount,
        wholesale_discount: record.price?.wholesale_discount,
        productType: record.productType,
      });

      setImages(
        record.images?.map((img, i) => ({
          uid: `-${i}`,
          name: "image.png",
          status: "done",
          url: `${import.meta.env.VITE_API_BASE_URL}${img.url}`,
          isExisting: true,
        })) || [],
      );
    } else {
      form.resetFields();
      setImages([]);
    }
  };

  // -------------------------------
  // SUBMIT
  // -------------------------------
  const onFinish = async (values) => {
    if (loading) return;

    const formData = new FormData();

    // normal fields
    formData.append("name", values.name);
    formData.append("product_Code", values.product_Code?.toUpperCase());
    formData.append("category", values.category);
    formData.append("description", values.description || "");
    formData.append("isActive", values.isActive ?? true);
    formData.append("unit", values.unit);
    formData.append("stock", values.quantity);
    formData.append("wholesale_price", values.wholesale_price);
    formData.append("customer_price", values.customer_price);

    formData.append("productType", values.productType);
    if (values.customer_discount !== undefined) {
      formData.append("customer_discount", values.customer_discount);
    }

    if (values.wholesale_discount !== undefined) {
      formData.append("wholesale_discount", values.wholesale_discount);
    }
    // 🔥 SEND EXISTING IMAGES THAT ARE STILL KEPT
    const existingImages = images
      .filter((img) => img.isExisting)
      .map((img) => ({
        url: img.url.replace(import.meta.env.VITE_API_BASE_URL, ""),
        alt: values.name,
      }));

    formData.append("existingImages", JSON.stringify(existingImages));

    // 🔥 SEND NEW IMAGES
    images.forEach((img) => {
      if (!img.isExisting && img.originFileObj) {
        formData.append("images", img.originFileObj);
      }
    });

    const res = editing
      ? await dispatch(updateProduct({ id: editing._id, data: formData }))
      : await dispatch(createProduct({ data: formData }));

    if (
      (editing && updateProduct.fulfilled.match(res)) ||
      (!editing && createProduct.fulfilled.match(res))
    ) {
      setOpen(false);
    }
  };

  // -------------------------------
  // IMAGE UPLOAD CONFIG
  // -------------------------------
  const uploadProps = {
    listType: "picture-card",
    fileList: images,
    maxCount: 3,
    beforeUpload: (file) => {
      setImages((prev) => [
        ...prev,
        {
          uid: file.uid,
          name: file.name,
          status: "done",
          originFileObj: file,
          url: URL.createObjectURL(file),
        },
      ]);
      return false;
    },
    onRemove: (file) => {
      setImages((prev) => prev.filter((f) => f.uid !== file.uid));
    },
  };

  // -------------------------------
  // TABLE COLUMNS
  // -------------------------------
  const columns = [
    { title: "No", render: (_, __, i) => i + 1 },
    { title: "Code", dataIndex: "product_Code" },
    {
      title: "Image",
      render: (_, r) =>
        r.images?.length ? (
          <Image
            width={50}
            src={`${import.meta.env.VITE_API_BASE_URL}${r?.images[0]?.url}`}
          />
        ) : (
          "—"
        ),
    },
    { title: "Product", dataIndex: "name" },
    { title: "Category", render: (_, r) => r.category?.name },
    { title: "Unit", dataIndex: "unit" },
    {
      title: "W.Dis (%)",
      render: (_, r) => r.price?.wholesale_discount ?? "-",
    },
    {
      title: "C.Dis (%)",
      render: (_, r) => r.price?.customer_discount ?? "-",
    },
    {
      title: "W.Price",
      render: (_, r) => <>₹{r.price?.wholesale_price ?? "-"}</>,
    },
    {
      title: "C.Price",
      render: (_, r) => <>₹{r.price?.customer_price ?? "-"}</>,
    },
    {
      title: "Status",
      render: (_, r) => (
        <span style={{ color: r.isActive ? "green" : "red" }}>
          {r.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Actions",
      render: (_, r) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button icon={<EditOutlined />} onClick={() => openModal(r)} />
          <Popconfirm
            title="Delete product?"
            onConfirm={() => dispatch(deleteProduct({ id: r._id }))}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  // -------------------------------
  // RENDER
  // -------------------------------
  return (
    <div style={{ padding: 24, background: "#fff", borderRadius: 8 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2>Product Management</h2>
        <Input
          placeholder="Search by product, category, or unit"
          style={{ width: 300 }}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openModal()}
        >
          Add Product
        </Button>
      </div>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={filteredProducts}
        loading={loading}
      />

      <Modal
        open={open}
        title={editing ? "Edit Product" : "Create Product"}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={loading}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            isActive: true,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Product Code"
                name="product_Code"
                rules={[
                  { required: true, message: "Please enter product code" },
                ]}
              >
                <Input placeholder="Enter unique product code" />
              </Form.Item>
            </Col>
            {/* PRODUCT NAME */}
            <Col span={12}>
              <Form.Item
                label="Product Name"
                name="name"
                rules={[
                  { required: true, message: "Please enter product name" },
                ]}
              >
                <Input placeholder="Enter product name" />
              </Form.Item>
            </Col>

            {/* CATEGORY */}
            <Col span={12}>
              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: "Please select category" }]}
              >
                <Select placeholder="Select category">
                  {categories.map((c) => (
                    <Option key={c._id} value={c._id}>
                      {c.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Product Type"
                name="productType"
                rules={[
                  { required: true, message: "Please select product type" },
                ]}
              >
                <Select placeholder="Select product type">
                  {PRODUCT_TYPES.map((type) => (
                    <Option key={type.value} value={type.value}>
                      <Tag color={type.color} style={{ marginRight: 8 }}>
                        {type.label}
                      </Tag>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* DESCRIPTION */}
          <Form.Item label="Description" name="description">
            <Input.TextArea
              rows={3}
              placeholder="Product description (optional)"
            />
          </Form.Item>

          <Divider titlePlacement="left">Variant Details</Divider>

          <Row gutter={16}>
            {/* UNIT */}
            <Col span={6}>
              <Form.Item label="Unit" name="unit" initialValue="pcs">
                <Select>
                  <Option value="pcs">pcs</Option>
                  <Option value="g">g</Option>
                  <Option value="kg">kg</Option>
                  <Option value="box">box</Option>
                  <Option value="pack">pack</Option>
                </Select>
              </Form.Item>
            </Col>
            {/* STOCK / QUANTITY */}
            <Col span={6}>
              <Form.Item
                label="Quantity"
                name="quantity"
                rules={[{ required: true, message: "Enter quantity" }]}
              >
                <InputNumber min={0} style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            {/* MRP */}
            <Col span={6}>
              <Form.Item
                label="WholeSale Price"
                name="wholesale_price"
                rules={[{ required: true }]}
                style={{ flex: 1 }}
              >
                <InputNumber style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            {/* SELLING PRICE */}
            <Col span={6}>
              <Form.Item
                label="Customer Price"
                name="customer_price"
                rules={[{ required: true }]}
                style={{ flex: 1 }}
              >
                <InputNumber style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item label="Wholesale Discount %" name="wholesale_discount">
                <InputNumber min={0} max={100} style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="Customer Discount %" name="customer_discount">
                <InputNumber min={0} max={100} style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col span={6}>
              {/* STATUS */}
              <Form.Item
                label="Active Status"
                name="isActive"
                valuePropName="checked"
              >
                <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <div>
                <Text type="secondary">
                  Wholesale Discount ({wholesaleDiscount}%)
                </Text>
                <br />
                <Text strong>₹ {wholesaleDiscountAmount.toFixed(2)}</Text>
                <br />
                <Text type="success">
                  Final: ₹ {wholesaleFinalPrice.toFixed(2)}
                </Text>
              </div>

              <Divider />

              <div>
                <Text type="secondary">
                  Customer Discount ({customerDiscount}%)
                </Text>
                <br />
                <Text strong>₹ {customerDiscountAmount.toFixed(2)}</Text>
                <br />
                <Text type="success">
                  Final: ₹ {customerFinalPrice.toFixed(2)}
                </Text>
              </div>
            </Col>
          </Row>
          <Divider titlePlacement="left">Images</Divider>

          {/* IMAGE UPLOAD */}
          <Form.Item label="Product Images (Max 3)">
            <Upload {...uploadProps}>
              {images.length >= 3 ? null : (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Upload</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Divider />
        </Form>
      </Modal>
    </div>
  );
}
