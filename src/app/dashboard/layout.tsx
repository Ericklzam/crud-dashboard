"use client";

import { Layout, ConfigProvider } from "antd";
import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const { Header, Content } = Layout;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  // Widths for sidebar
  const expandedWidth = 220;
  const collapsedWidth = 80;

  return (
    <ConfigProvider>
      <Layout style={{ minHeight: "100vh" }}>
        
        {/* FIXED SIDEBAR */}
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* MAIN CONTENT → add paddingLeft based on collapsed state */}
        <Layout
          style={{
            marginLeft: collapsed ? collapsedWidth : expandedWidth,
            transition: "margin-left 0.25s ease",
          }}
        >
          <Header
            style={{
              background: "#fff",
              paddingInline: 24,
              display: "flex",
              alignItems: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
          >
            <Topbar />
          </Header>

          <Content
            style={{
              margin: 24,
              padding: 24,
              background: "#fff",
              borderRadius: 12,
              minHeight: "80vh",
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
