"use client";

import { Card, Input, Switch, Typography, Space, Divider } from "antd";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function SettingsPage() {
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
      <Title level={2}>Ajustes</Title>

      {/* ACCOUNT INFO */}
      <Card style={{ marginBottom: 20, borderRadius: 12 }}>
        <Title level={4}>Información de la cuenta</Title>

        <Space direction="vertical" style={{ width: "100%" }}>
          <div>
            <Text>Correo electrónico</Text>
            <Input
              defaultValue="usuario@correo.com"
              style={{ marginTop: 4, borderRadius: 10 }}
            />
          </div>

          <div>
            <Text>Nombre</Text>
            <Input
              defaultValue="Juan Pérez"
              style={{ marginTop: 4, borderRadius: 10 }}
            />
          </div>

          <div>
            <Text>Contraseña</Text>
            <Input.Password
              defaultValue="*******"
              style={{ marginTop: 4, borderRadius: 10 }}
            />
          </div>
        </Space>
      </Card>

      {/* NOTIFICATIONS */}
      <Card style={{ marginBottom: 20, borderRadius: 12 }}>
        <Title level={4}>Notificaciones</Title>

        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Text>Recibir notificaciones por correo</Text>
            <Switch defaultChecked />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Text>Alertas de actividad</Text>
            <Switch />
          </div>
        </Space>
      </Card>

      {/* APP PREFERENCES */}
      <Card style={{ borderRadius: 12 }}>
        <Title level={4}>Preferencias</Title>

        <Space direction="vertical" size="large">
          <Text>Tema: Claro / Oscuro (próximamente)</Text>
          <Text>Idioma: Español</Text>
        </Space>
      </Card>
    </div>
  );
}
