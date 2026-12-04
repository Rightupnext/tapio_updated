import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Switch,
  Upload,
  Image,
  Row,
  Col,
  Divider,
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} from "../store/slices/banner.slice";

export default function BannerManagement() {
  const dispatch = useDispatch();
  const { list: banners, loading } = useSelector((s) => s.banners);

  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [images, setImages] = useState({ mobile: [], tablet: [], desktop: [] });

  // --------------------------
  // INIT
  // --------------------------
  useEffect(() => {
    if (!banners.length) {
      dispatch(fetchBanners());
    }
  }, [dispatch, banners.length]);

  // --------------------------
  // OPEN MODAL
  // --------------------------
  const openModal = (record = null) => {
    setEditing(record);
    setOpen(true);

    if (record) {
      form.setFieldsValue({
        title: record.title,
        description: record.description,
        link: record.link,
        isActive: record.isActive,
      });

      // Set images for preview
      setImages({
        mobile: record.images?.mobile
          ? [
              {
                uid: "-1",
                name: "mobile.webp",
                status: "done",
                url: `${import.meta.env.VITE_API_BASE_URL}${
                  record.images.mobile.url
                }`,
                isExisting: true,
              },
            ]
          : [],
        tablet: record.images?.tablet
          ? [
              {
                uid: "-2",
                name: "tablet.webp",
                status: "done",
                url: `${import.meta.env.VITE_API_BASE_URL}${
                  record.images.tablet.url
                }`,
                isExisting: true,
              },
            ]
          : [],
        desktop: record.images?.desktop
          ? [
              {
                uid: "-3",
                name: "desktop.webp",
                status: "done",
                url: `${import.meta.env.VITE_API_BASE_URL}${
                  record.images.desktop.url
                }`,
                isExisting: true,
              },
            ]
          : [],
      });
    } else {
      form.resetFields();
      setImages({ mobile: [], tablet: [], desktop: [] });
    }
  };

  // --------------------------
  // IMAGE UPLOAD CONFIG
  // --------------------------
  const getUploadProps = (field) => ({
    listType: "picture-card",
    fileList: images[field],
    beforeUpload: (file) => {
      setImages((prev) => ({
        ...prev,
        [field]: [
          ...prev[field],
          {
            uid: file.uid,
            name: file.name,
            status: "done",
            originFileObj: file,
            url: URL.createObjectURL(file),
          },
        ],
      }));
      return false; // prevent auto upload
    },
    onRemove: (file) => {
      setImages((prev) => ({
        ...prev,
        [field]: prev[field].filter((f) => f.uid !== file.uid),
      }));
    },
    maxCount: 1,
  });

  // --------------------------
  // SUBMIT
  // --------------------------
  const onFinish = async (values) => {
    const formData = new FormData();
    formData.append("title", values.title?.trim() || "");
    formData.append("description", values.description || "");
    formData.append("link", values.link || "");
    formData.append("isActive", values.isActive ?? true);

    ["mobile", "tablet", "desktop"].forEach((field) => {
      images[field].forEach((img) => {
        if (!img.isExisting && img.originFileObj) {
          formData.append(field, img.originFileObj);
        }
      });
    });

    const res = editing
      ? await dispatch(updateBanner({ id: editing._id, data: formData }))
      : await dispatch(createBanner({ data: formData }));

    if (
      createBanner.fulfilled.match(res) ||
      updateBanner.fulfilled.match(res)
    ) {
      setOpen(false);
      setEditing(null);
      setImages({ mobile: [], tablet: [], desktop: [] });
      form.resetFields();
    }
  };

  // --------------------------
  // TABLE COLUMNS
  // --------------------------
  const columns = [
    {
      title: "No",
      render: (_, __, i) => i + 1,
    },
    {
      title: "Mobile",
      render: (_, r) =>
        r.images?.mobile && (
          <Image
            width={50}
            src={`${import.meta.env.VITE_API_BASE_URL}${r.images.mobile.url}`}
          />
        ),
    },
    {
      title: "Tablet",
      render: (_, r) =>
        r.images?.tablet && (
          <Image
            width={50}
            src={`${import.meta.env.VITE_API_BASE_URL}${r.images.tablet.url}`}
          />
        ),
    },
    {
      title: "Desktop",
      render: (_, r) =>
        r.images?.desktop && (
          <Image
            width={50}
            src={`${import.meta.env.VITE_API_BASE_URL}${r.images.desktop.url}`}
          />
        ),
    },
    { title: "Title", dataIndex: "title" },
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
            title="Delete banner?"
            onConfirm={() => dispatch(deleteBanner({ id: r._id }))}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  // --------------------------
  // RENDER
  // --------------------------
  return (
    <div style={{ padding: 24, background: "#fff", borderRadius: 8 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2>Banner Management</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => openModal()}
        >
          Add Banner
        </Button>
      </div>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={banners}
        loading={loading}
      />

      {/* MODAL */}
      <Modal
        open={open}
        title={editing ? "Edit Banner" : "Create Banner"}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        width={800}
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: "Please enter a title" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item name="link" label="Link">
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Divider>Banner Images</Divider>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item label="Mobile">
                <Upload {...getUploadProps("mobile")}>
                  <UploadOutlined />
                </Upload>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Tablet">
                <Upload {...getUploadProps("tablet")}>
                  <UploadOutlined />
                </Upload>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Desktop">
                <Upload {...getUploadProps("desktop")}>
                  <UploadOutlined />
                </Upload>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="isActive"
            label="Active"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
