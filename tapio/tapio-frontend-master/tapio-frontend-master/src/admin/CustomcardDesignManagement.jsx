import React, { useEffect } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyDesigns } from "../store/slices/nfcDesign.slice";
import { Table, Spin, Empty, Image, Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import { CloudDownloadOutlined, EditOutlined } from "@ant-design/icons";
const CustomcardDesignManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    list: designs,
    loading,
    error,
  } = useSelector((state) => state.nfcDesign);

  useEffect(() => {
    dispatch(fetchMyDesigns());
  }, [dispatch]);
  const getImageUrl = (path) => {
    if (!path) return "";

    // ✅ If already full URL → return as is
    if (path.startsWith("http") || path.startsWith("https")) {
      return path;
    }

    // ✅ Else → prepend base URL
    return `${import.meta.env.VITE_API_BASE_URL}${path}`;
  };
  const handleDownload = async (record) => {
    const zip = new JSZip();

    const addImageToZip = async (url, name) => {
      if (!url) return;

      const response = await fetch(getImageUrl(url));
      const blob = await response.blob();
      zip.file(name, blob);
    };

    await addImageToZip(record.frontImage, `${record._id}-front.png`);
    await addImageToZip(record.backImage, `${record._id}-back.png`);

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, `${record._id}-design.zip`);
  };
  // ✅ Table Columns
  const columns = [
    {
      title: "Preview",
      key: "preview",
      render: (_, record) => (
        <div className="flex gap-2">
          {record.frontImage && (
            <Image
              src={getImageUrl(record.frontImage)}
              alt="front"
              className="w-16 h-10 object-cover rounded"
            />
          )}
          {record.backImage && (
            <Image
              src={getImageUrl(record.backImage)}
              alt="back"
              className="w-16 h-10 object-cover rounded"
            />
          )}
        </div>
      ),
    },
    {
      title: "Created By",
      dataIndex: "user",
      key: "user",
      render: (user) => user?.name || "Unknown",
      ellipsis: true,
    },
    {
      title: "Design ID",
      dataIndex: "_id",
      key: "_id",
      ellipsis: true,
    },
    {
      title: "Created Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => new Date(date).toLocaleString(),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-4">
          <Tooltip title="Download Images">
            <button
              onClick={() => handleDownload(record)}
              className="text-orange-500 hover:underline cursor-pointer"
            >
              <CloudDownloadOutlined />
            </button>
          </Tooltip>
          <button
            onClick={() => navigate(`/admin/nfc-card-editor/${record._id}`)}
            className="text-orange-500 hover:underline cursor-pointer"
          >
            Edit <EditOutlined />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* 🔄 Loading */}
      {loading ? (
        <div className="flex justify-center">
          <Spin size="large" />
        </div>
      ) : designs?.length === 0 ? (
        <Empty description="No Designs Found" />
      ) : (
        <>
          {/* ✅ CARD GRID */}

          {/* ✅ TABLE VIEW */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Design List</h2>

            <Table
              columns={columns}
              dataSource={designs}
              rowKey="_id"
              pagination={{ pageSize: 6 }}
            />
          </div>
        </>
      )}
    </div>
  );
};
export default CustomcardDesignManagement;
