"use client";

import { Card, Row, Col, List, Typography } from "antd";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("sessionUser");
    if (!stored) {
      router.push("/");
      return;
    }
    setUser(JSON.parse(stored));
  }, []);

  if (!user) return null;

  return (
    <div>
      <Title level={2}>Bienvenido, {user.role.toUpperCase()}</Title>

      {/* KPI CARDS */}
      <Row gutter={20} style={{ marginBottom: 20 }}>
        <Col span={8}>
          <Card style={{ borderRadius: 12 }}>
            <Title level={4}>Clientes activos</Title>
            <Text style={{ fontSize: 28, fontWeight: 600 }}>128</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card style={{ borderRadius: 12 }}>
            <Title level={4}>Solicitudes pendientes</Title>
            <Text style={{ fontSize: 28, fontWeight: 600 }}>23</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card style={{ borderRadius: 12 }}>
            <Title level={4}>Ingresos del mes</Title>
            <Text style={{ fontSize: 28, fontWeight: 600 }}>$56,200</Text>
          </Card>
        </Col>
      </Row>

      {/* CHART PLACEHOLDER */}
      <Card
        style={{
          marginBottom: 20,
          height: 280,
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#999",
          fontSize: 18,
        }}
      >
        <span>Aquí irá una gráfica (Recharts / ECharts / Ant Charts)</span>
      </Card>

      {/* RECENT DATA */}
      <Card style={{ borderRadius: 12 }}>
        <Title level={4}>Actividad Reciente</Title>
        <List
          dataSource={[
            "Nuevo cliente registrado.",
            "Usuario Juan aprobó una solicitud.",
            "Se actualizó la información fiscal.",
            "Se agregó un nuevo administrador.",
          ]}
          renderItem={(item) => <List.Item>{item}</List.Item>}
        />
      </Card>
    </div>
  );
}
