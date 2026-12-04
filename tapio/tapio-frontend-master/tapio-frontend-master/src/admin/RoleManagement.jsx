import React, { useEffect, useState } from "react";
import { Card, Table, Tag, Button, Input, Avatar, Select, Modal, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  SearchOutlined,
  PhoneOutlined,
  CloseOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { fetchUsers, updateUser } from "../store/slices/userSlice";

const roleColor = {
  admin: "red",
  wholesale: "blue",
  customer: "green",
};

export default function RoleManagement() {
  const dispatch = useDispatch();
  const { list: Users, auth, loading } = useSelector((state) => state.users);
  const currentUser = auth?.user;
  const [selectedUser, setSelectedUser] = useState(null);
  const [roleFilter, setRoleFilter] = useState("all");
  const [searchText, setSearchText] = useState("");

  const filteredUsers = Users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;

    const search = searchText.toLowerCase();
    const matchesSearch =
      u.name?.toLowerCase().includes(search) ||
      u.email?.toLowerCase().includes(search);

    return matchesRole && matchesSearch;
  });

  useEffect(() => {
    if (!Users.length) {
      dispatch(fetchUsers());
    }
  }, [dispatch, Users.length]);
  const handleRoleChange = (newRole) => {
    if (!selectedUser) return;

    const update = async () => {
      try {
        const res = await dispatch(
          updateUser({ id: selectedUser._id, role: newRole })
        );

        if (updateUser.fulfilled.match(res)) {
          const updatedUser = res.payload.updated; // unwrap backend response
          setSelectedUser(updatedUser); // update sidebar immediately

          // Optionally update Redux list if needed
          // dispatch(fetchUsers());
        }
      } catch {
        message.error("Failed to update role");
      }
    };

    if (newRole === "admin") {
      Modal.confirm({
        title: `Are you sure?`,
        content: `Do you really want to promote ${selectedUser.name} to Admin?`,
        okText: "Yes",
        cancelText: "No",
        async onOk() {
          await update();
        },
        maskClosable: true, // allows closing modal by clicking outside
      });
    } else {
      update();
    }
  };

  const handleToggleStatus = () => {
    if (!selectedUser) return;
    const currentStatus = selectedUser.status || "Active";
    const isDisabled = currentStatus === "Disabled";
    const nextStatus = isDisabled ? "Active" : "Disabled";

    if (!isDisabled && selectedUser._id === currentUser?._id) {
      message.warning("You cannot disable your own account");
      return;
    }

    const runStatusUpdate = async () => {
      try {
        const res = await dispatch(
          updateUser({ id: selectedUser._id, status: nextStatus }),
        );
        if (updateUser.fulfilled.match(res)) {
          setSelectedUser(res.payload.updated);
        }
      } catch {
        message.error("Failed to update user status");
      }
    };

    Modal.confirm({
      title: isDisabled ? "Enable user?" : "Disable user?",
      content: isDisabled
        ? `Allow ${selectedUser.name} to log in again?`
        : `Disable ${selectedUser.name}? They will no longer be able to log in.`,
      okText: isDisabled ? "Enable" : "Disable",
      okButtonProps: { danger: !isDisabled },
      cancelText: "Cancel",
      async onOk() {
        await runStatusUpdate();
      },
      maskClosable: true,
    });
  };

  const columns = [
    { title: "USER ID", dataIndex: "_id" },
    { title: "NAME", dataIndex: "name" },
    { title: "EMAIL", dataIndex: "email" },
    {
      title: "ROLE",
      render: (_, r) => <Tag color={roleColor[r.role]}>{r.role}</Tag>,
    },
    {
      title: "STATUS",
      render: (_, r) => {
        const status = r.status || "Active";
        return <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>;
      },
    },
    {
      title: "ACTION",
      render: (_, r) => (
        <Button type="link" onClick={() => setSelectedUser(r)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="flex  ">
      {/* LEFT SIDE */}
      <div className="flex-1">
        <Card
          title="User Role Management"
          extra={
            <div className="flex gap-2">
              <Input
                prefix={<SearchOutlined />}
                placeholder="Search by name or email"
                className="w-64"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                allowClear
              />

              <Select
                value={roleFilter}
                onChange={setRoleFilter}
                className="w-40"
                options={[
                  { value: "all", label: "All Roles" },
                  { value: "admin", label: "Admin" },
                  { value: "wholesale", label: "Wholesale" },
                  { value: "customer", label: "Customer" },
                ]}
              />
            </div>
          }
        >
          <Table
            columns={columns}
            dataSource={filteredUsers}
            rowKey="_id"
            pagination={false}
          />
        </Card>
      </div>

      {/* RIGHT SIDEBAR */}
      {selectedUser && (
        <div className="w-[380px] px-2">
          <Card
            title={
              <div className="flex items-center justify-between">
                <span>{selectedUser.name}</span>
                <Button
                  type="text"
                  icon={<CloseOutlined />}
                  onClick={() => setSelectedUser(null)}
                />
              </div>
            }
          >
            {/* USER INFO */}
            <div className="flex items-center gap-3 mb-4">
              <Avatar size={48} icon={<UserOutlined />} />
              <div>
                <p className="font-medium">{selectedUser.name}</p>
                <p className="text-sm text-gray-500">{selectedUser.email}</p>
              </div>
              <Button
                shape="circle"
                icon={<PhoneOutlined />}
                className="ml-auto"
              />
            </div>

            {/* ROLE & STATUS */}
            <div className="mb-4 flex items-center gap-6">
              <div>
                <p className="text-xs text-gray-400">ROLE</p>
                <Tag
                  color={roleColor[selectedUser?.role] || "gray"}
                  className="mt-1"
                >
                  {selectedUser?.role?.toUpperCase() || "N/A"}
                </Tag>
              </div>
              <div>
                <p className="text-xs text-gray-400">STATUS</p>
                <Tag
                  color={
                    (selectedUser?.status || "Active") === "Active"
                      ? "green"
                      : "red"
                  }
                  className="mt-1"
                >
                  {(selectedUser?.status || "Active").toUpperCase()}
                </Tag>
              </div>
            </div>

            {/* META */}
            <div className="mb-4">
              <p className="text-xs text-gray-400">ACCOUNT DETAILS</p>
              <p className="text-sm">
                Joined: {new Date(selectedUser.createdAt).toLocaleDateString()}
              </p>
              <p className="text-sm">Orders: {selectedUser.orders || 0}</p>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 items-center">
              <Select
                value={selectedUser.role}
                onChange={handleRoleChange}
                className="w-full mt-1"
                options={[
                  { value: "admin", label: "Admin" },
                  { value: "wholesale", label: "Wholesale" },
                  { value: "customer", label: "Customer" },
                ]}
              />
              <Button
                danger={(selectedUser?.status || "Active") !== "Disabled"}
                type={
                  (selectedUser?.status || "Active") === "Disabled"
                    ? "primary"
                    : "default"
                }
                block
                loading={loading?.updateUser}
                onClick={handleToggleStatus}
              >
                {(selectedUser?.status || "Active") === "Disabled"
                  ? "Enable User"
                  : "Disable User"}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
