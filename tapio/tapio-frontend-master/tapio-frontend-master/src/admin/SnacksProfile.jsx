import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  Button,
  Switch,
  Upload,
  Row,
  Col,
  Card,
  message,
} from "antd";
import {
  HomeOutlined,
  CameraOutlined,
  SaveOutlined,
  PhoneOutlined,
  MailOutlined,
  ShopOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  upsertCompanyProfile,
  fetchMyCompanyProfile,
} from "../store/slices/companyProfile.slice";

const { Option } = Select;
const DEFAULT_LOGO_URL =
  "https://api.dicebear.com/7.x/initials/svg?seed=Company";

const CompanyProfileForm = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [logoFile, setLogoFile] = useState(null);

  const [pickupEditable, setPickupEditable] = useState(false);
  const { data, loading } = useSelector((state) => state.companyProfile);
  const [previewLogoUrl, setPreviewLogoUrl] = useState(null);
  const logoUrl = previewLogoUrl ?? data?.logoUrl ?? DEFAULT_LOGO_URL;
  useEffect(() => {
    dispatch(fetchMyCompanyProfile());
  }, [dispatch]);
  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    }
  }, [data, form]);
  const onFinish = async (values) => {
    const formData = new FormData();

    // Company
    formData.append("companyName", values.companyName || "");
    formData.append("brandName", values.brandName || "");
    formData.append("gstin", values.gstin || "");
    formData.append("pan", values.pan || "");
    formData.append("companyEmail", values.companyEmail || "");
    formData.append("companyPhone", values.companyPhone || "");
    formData.append("registeredAddress", values.registeredAddress || "");

    // Pickup Address
    Object.entries({
      pickupLocationName: values.pickupLocationName,
      pickupContactName: values.pickupContactName,
      pickupPhone: values.pickupPhone,
      pickupEmail: values.pickupEmail,
      pickupAddress: values.pickupAddress,
      pickupCity: values.pickupCity,
      pickupState: values.pickupState,
      pickupPinCode: values.pickupPinCode,
      pickupCountry: values.pickupCountry || "IN",
    }).forEach(([key, val]) => formData.append(`${key}`, val ?? ""));

    // Logo
    if (logoFile) {
      formData.append("companyProfile", logoFile);
    }

    try {
      await dispatch(upsertCompanyProfile({ data: formData })).unwrap();
      setLogoFile(null);
      setPreviewLogoUrl(null);
    } catch (err) {
      message.error(err?.message || "Failed to save company profile");
    }
  };

  const onFinishFailed = () => {
    setPickupEditable(true);
    message.warning("Please fill in all required Company and Pickup Address fields");
  };

  const uploadProps = {
    showUploadList: false,
    beforeUpload: (file) => {
      setLogoFile(file); // ✅ THIS WAS MISSING
      setPreviewLogoUrl(URL.createObjectURL(file));

      return false; // prevent auto upload
    },
  };
  const getLogoSrc = () => {
    if (!logoUrl) return DEFAULT_LOGO_URL;

    if (
      logoUrl.startsWith("blob:") ||
      logoUrl.startsWith("http://") ||
      logoUrl.startsWith("https://")
    ) {
      return logoUrl;
    }

    // server image
    return `${import.meta.env.VITE_API_BASE_URL}${logoUrl}`;
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <Card className="mx-auto rounded-2xl shadow-xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#7424e1] to-[#7b4dbd] h-24 rounded-xl" />

        {/* Logo */}
        <div className="flex flex-col items-center -mt-16 mb-8">
          <div className="relative">
            <img
              src={getLogoSrc()}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = DEFAULT_LOGO_URL;
              }}
              alt="Company Logo"
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-white object-cover"
            />
            <Upload {...uploadProps}>
              <Button
                shape="circle"
                icon={<CameraOutlined />}
                className="absolute bottom-0 right-0 bg-orange-500 text-white"
              />
            </Upload>
          </div>
        </div>

        {/* Title + Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h2 className="text-xl font-bold">Company Profile</h2>
            <p className="text-sm text-gray-500">
              Manage company & logistics information
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => {
                form.resetFields();
                setLogoFile(null);
                setPreviewLogoUrl(DEFAULT_LOGO_URL);
              }}
            >
              Clear All
            </Button>
            <Button
              className="!bg-[#001529]"
              type="primary"
              icon={<SaveOutlined />}
              loading={loading}
              onClick={() => form.submit()}
            >
              Save Changes
            </Button>
          </div>
        </div>

        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{
            country: "IN",
            pickupCountry: "IN",
            isActive: true,
          }}
        >
          {/* Company Details */}
          <Card
            title={
              <>
                <ShopOutlined /> Company Information
              </>
            }
            className="mb-6"
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Company Name"
                  name="companyName"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Registered Company Name" />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Brand Name" name="brandName">
                  <Input placeholder="Brand / Store Name" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="GSTIN"
                  name="gstin"
                  rules={[
                    {
                      pattern:
                        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                      message: "Invalid GSTIN",
                    },
                  ]}
                >
                  <Input
                    placeholder="15-digit GSTIN"
                    maxLength={15}
                    onChange={(e) => {
                      form.setFieldsValue({
                        gstin: e.target.value.toUpperCase(),
                      });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="PAN Number" name="pan">
                  <Input placeholder="PAN (optional)" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Company Email"
              name="companyEmail"
              rules={[{ type: "email", required: true }]}
            >
              <Input prefix={<MailOutlined />} />
            </Form.Item>

            <Form.Item
              label="Company Phone"
              name="companyPhone"
              rules={[{ required: true }]}
            >
              <Input prefix={<PhoneOutlined />} />
            </Form.Item>

            <Form.Item label="Registered Address" name="registeredAddress">
              <Input.TextArea rows={3} />
            </Form.Item>
          </Card>

          {/* Shiprocket Pickup */}
          <Card
            className="mb-6 bg-orange-50"
            title={
              <div className="flex justify-between items-center w-full">
                <span>
                  <HomeOutlined /> Shiprocket Pickup Address
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Edit</span>
                  <Switch
                    size="small"
                    checked={pickupEditable}
                    onChange={setPickupEditable}
                  />
                </div>
              </div>
            }
          >
            <Form.Item
              label="Pickup Location Name"
              name="pickupLocationName"
              rules={[{ required: true }]}
            >
              <Input placeholder="Main Warehouse" disabled={!pickupEditable} />
            </Form.Item>

            <Form.Item
              label="Contact Person"
              name="pickupContactName"
              rules={[{ required: true }]}
            >
              <Input disabled={!pickupEditable} />
            </Form.Item>

            <Form.Item
              label="Contact Phone"
              name="pickupPhone"
              rules={[{ required: true }]}
            >
              <Input prefix={<PhoneOutlined />} disabled={!pickupEditable} />
            </Form.Item>

            <Form.Item
              label="Contact Email"
              name="pickupEmail"
              rules={[{ required: true, type: "email" }]}
            >
              <Input prefix={<MailOutlined />} disabled={!pickupEditable} />
            </Form.Item>

            <Form.Item
              label="Pickup Address"
              name="pickupAddress"
              rules={[{ required: true }]}
            >
              <Input.TextArea rows={2} disabled={!pickupEditable} />
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="pickupCity"
                  label="City"
                  rules={[{ required: true }]}
                >
                  <Input disabled={!pickupEditable} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="pickupState"
                  label="State"
                  rules={[{ required: true }]}
                >
                  <Input disabled={!pickupEditable} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="pickupPinCode"
                  label="Pin Code"
                  rules={[{ required: true }]}
                >
                  <Input disabled={!pickupEditable} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="pickupCountry" label="Country">
              <Select disabled={!pickupEditable}>
                <Option value="IN">India</Option>
              </Select>
            </Form.Item>
          </Card>

          {/* Status */}
          {/* <Card title="Company Status">
            <Form.Item name="isActive" valuePropName="checked">
              <Switch /> Active Seller Account
            </Form.Item>
          </Card> */}
        </Form>
      </Card>
    </div>
  );
};

export default CompanyProfileForm;
