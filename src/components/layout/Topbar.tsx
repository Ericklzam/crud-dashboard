"use client";

import { Avatar, Dropdown, Typography, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Text } = Typography;

export default function Topbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("sessionUser");
    router.push("/");
  };

  const menuItems = [
    {
      key: "profile",
      label: <span onClick={() => router.push("/dashboard/profile")}>Mi perfil</span>,
    },
    {
      key: "settings",
      label: <span onClick={() => router.push("/dashboard/settings")}>Ajustes</span>,
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      danger: true,
      label: <span onClick={logout}>Cerrar sesión</span>,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Text strong style={{ fontSize: 18 }}>
        CRUD Dashboard
      </Text>

      <Dropdown menu={{ items: menuItems }} placement="bottomRight">
        <Space style={{ cursor: "pointer" }}>
          <Text type="secondary">Usuario</Text>
          <Avatar icon={<UserOutlined />} />
        </Space>
      </Dropdown>
    </div>
  );
}
