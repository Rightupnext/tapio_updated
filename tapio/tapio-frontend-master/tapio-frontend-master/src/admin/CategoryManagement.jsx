import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Upload,
  Switch,
  Popconfirm,
  Image,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../store/slices/category.slice";

export default function CategoryManagement() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.categories);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);

  useEffect(() => {
    if (!list.length) {
      dispatch(fetchCategories());
    }
  }, [dispatch, list.length]);

  const openModal = (record = null) => {
    setEditing(record);
    setOpen(true);

    if (record) {
      form.setFieldsValue({
        name: record.name,
        description: record.description,
        isActive: record.isActive,
      });

      // Show existing image in preview
      if (record.image?.url) {
        setFileList([
          {
            uid: "-1",
            name: "image.png",
            status: "done",
            url: `${import.meta.env.VITE_API_BASE_URL}${record.image.url}`,
            originFileObj: null, // existing file
            isExisting: true, // mark as existing
          },
        ]);
      } else {
        setFileList([]);
      }
    } else {
      form.resetFields();
      setFileList([]);
    }
  };

  const onFinish = (values) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("isActive", values.isActive);

    // Only send new image if user replaced it
    if (
      fileList.length > 0 &&
      !fileList[0].isExisting &&
      fileList[0].originFileObj
    ) {
      formData.append("category", fileList[0].originFileObj);
    }

    if (editing) {
      dispatch(updateCategory({ id: editing._id, data: formData }));
    } else {
      dispatch(createCategory({ data: formData }));
    }

    setOpen(false);
    setEditing(null);
    setFileList([]);
    form.resetFields();
  };

  const uploadProps = {
    listType: "picture-card",
    fileList,
    onRemove: (file) => {
      setFileList([]);
    },
    beforeUpload: (file) => {
      // Replace the current file
      setFileList([
        {
          uid: file.uid,
          name: file.name,
          status: "done",
          originFileObj: file,
          url: URL.createObjectURL(file),
        },
      ]);
      return false; // prevent auto upload
    },
  };

  const columns = [
    {
      title: "No",
      key: "index",
      render: (_, __, index) => index + 1,
    },
    { title: "Category", dataIndex: "name", key: "name" },
    { title: "Slug", dataIndex: "slug", key: "slug" },
    {
      title: "Status",
      dataIndex: "isActive",
      render: (val) =>
        val ? (
          <span style={{ color: "green" }}>Active</span>
        ) : (
          <span style={{ color: "red" }}>Inactive</span>
        ),
    },
    {
      title: "Image",
      dataIndex: "image",
      render: (val) =>
        val?.url ? (
          <Image
            src={`${import.meta.env.VITE_API_BASE_URL}${val.url}`}
            alt={val?.alt || "Category"}
            width={80}
            height={80}
          />
        ) : (
          "No Image"
        ),
    },
    {
      title: "Actions",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button onClick={() => openModal(record)} icon={<EditOutlined />} />
          <Popconfirm
            title="Delete category?"
            onConfirm={() => dispatch(deleteCategory({ id: record._id }))}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: "#fff", borderRadius: 8 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2>Category Management</h2>
        <Button icon={<PlusOutlined />} onClick={() => openModal()}>
          Add Category
        </Button>
      </div>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={list}
        loading={loading}
        pagination={{ pageSize: 8 }}
      />

      <Modal
        open={open}
        title={editing ? "Edit Category" : "Create Category"}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        okText="Save"
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item
            label="Category Name"
            name="name"
            rules={[{ required: true, message: "Name is required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item label="Category Image">
            <Upload {...uploadProps} maxCount={1}>
              {fileList.length === 0 && (
                <div>
                  <UploadOutlined />
                  <div>Upload</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item label="Active" name="isActive" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
