// Auth.jsx
import React, { useState } from "react";
import { Tabs, Form, Input, Button, notification, Divider } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import LoginImg from "../assets/login-img.webp";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../store/slices/userSlice";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.users);
  const [activeTab, setActiveTab] = useState("1"); // 👈 controlled tab

  const handleLogin = async (values) => {
    const res = await dispatch(
      loginUser({
        ...values,
        email: values.email?.trim(),
      }),
    );

    if (loginUser.fulfilled.match(res)) {
      const { user } = res.payload;
      if (user.logout === true && user.role === "admin") {
        navigate("/admin");
      } else if (
        user.logout === true &&
        (user.role === "customer" || user.role === "wholesale")
      ) {
        navigate("/");
      } else {
        notification.error({
          title: "Login blocked",
          description: "Your account is logged out or role not allowed",
        });
      }
    } else if (loginUser.rejected.match(res)) {
      const msg =
        res.payload?.message || res.error?.message || "Invalid email or password";
      notification.error({
        title: "Login failed",
        description: msg,
      });
    }
  };

  const handleRegister = async (values) => {
    const res = await dispatch(
      registerUser({
        ...values,
        email: values.email?.trim(),
      }),
    );

    if (registerUser.fulfilled.match(res)) {
      setActiveTab("1"); // 👈 switch to Login tab
    }
  };

  const tabItems = [
    {
      key: "1",
      label: "Login",
      children: (
        <Form layout="vertical" onFinish={handleLogin}>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input prefix={<MailOutlined />} autoComplete="email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              autoComplete="current-password"
            />
          </Form.Item>

          <div className="text-right text-sm mb-4 text-[#7424e1] cursor-pointer">
            Forgot password?
          </div>

          <Button
            htmlType="submit"
            block
            size="large"
            loading={loading.loginUser}
            style={{
              backgroundColor: "#7424e1",
              borderColor: "#7424e1",
              color: "white",
            }}
          >
            Sign In
          </Button>
        </Form>
      ),
    },
    {
      key: "2",
      label: "Register",
      children: (
        <Form layout="vertical" onFinish={handleRegister}>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true }]}
          >
            <Input prefix={<UserOutlined />} autoComplete="name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true },
              { type: "email", message: "Enter valid email" },
            ]}
          >
            <Input prefix={<MailOutlined />} autoComplete="email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, min: 6 }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="confirm"
            label="Confirm Password"
            dependencies={["password"]}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  return !value || getFieldValue("password") === value
                    ? Promise.resolve()
                    : Promise.reject(new Error("Passwords do not match"));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              autoComplete="new-password"
            />
          </Form.Item>

          <Button
            htmlType="submit"
            block
            size="large"
            loading={loading.registerUser}
            style={{
              backgroundColor: "#7424e1",
              borderColor: "#7424e1",
              color: "white",
            }}
          >
            Create Account
          </Button>

          <Divider />
        </Form>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7424e1] via-green-100 to-[#7424e1] flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">

        {/* ---------------- IMAGE SECTION (TOP ON MOBILE) ---------------- */}
        <div className="w-full md:w-1/2 relative h-64 md:h-auto">
          <img
            src={LoginImg}
            alt="auth"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ---------------- FORM SECTION ---------------- */}
        <div className="w-full md:w-1/2 p-3 sm:p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-1">
            Sign in to your Account
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Login or create a new account
          </p>

          <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />
        </div>
      </div>
    </div>
  );
}
