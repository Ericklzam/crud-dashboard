"use client";

import { Layout, Menu } from "antd";
import { DashboardOutlined, UserOutlined, SettingOutlined, BuildOutlined} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const { Sider } = Layout;

type UserRole = "admin" | "employee" | "custom";

const menuByRole: Record<
  UserRole,
  { label: string; icon: React.ReactNode; href: string }[]
> = {
  admin: [
    { label: "Dashboard", icon: <DashboardOutlined />, href: "/dashboard" },
    { label: "Clientes", icon: <UserOutlined />, href: "/dashboard/clients" },
    { label: "Builder", icon: <BuildOutlined />, href: "/dashboard/builder" },
    { label: "Ajustes", icon: <SettingOutlined />, href: "/dashboard/settings" },
  ],
  employee: [
    { label: "Dashboard", icon: <DashboardOutlined />, href: "/dashboard" },
    { label: "Clientes", icon: <UserOutlined />, href: "/dashboard/clients" },
    { label: "Ajustes", icon: <SettingOutlined />, href: "/dashboard/settings" },
  ],
  custom: [
    { label: "Dashboard", icon: <DashboardOutlined />, href: "/dashboard" },
    { label: "Ajustes", icon: <SettingOutlined />, href: "/dashboard/settings" },
  ],
};

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const pathname = usePathname();
  const [role, setRole] = useState<UserRole>("admin");

  useEffect(() => {
    const stored = localStorage.getItem("sessionUser");
    if (stored) {
      const user = JSON.parse(stored);
      setRole(user.role);
    }
  }, []);

  const items = menuByRole[role].map((item) => ({
    key: item.href,
    icon: item.icon,
    label: <Link href={item.href}>{item.label}</Link>,
  }));

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      width={220}
      collapsedWidth={80}
      style={{
        background: "#001529",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
      }}
    >
      {/* LOGO / TITLE */}
      <div
        style={{
          height: 70,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          paddingLeft: collapsed ? 0 : 20,
          color: "white",
          fontWeight: 600,
          fontSize: collapsed ? 20 : 18,
          transition: "all 0.25s ease",
        }}
      >
        {collapsed ? "P" : "Penguino Admin"}
      </div>

      <Menu theme="dark" mode="inline" selectedKeys={[pathname]} items={items} />
    </Sider>
  );
}
