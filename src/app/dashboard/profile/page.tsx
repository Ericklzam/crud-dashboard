"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Avatar,
  Button,
  Card,
  Input,
  Space,
  Typography,
  Upload,
  Divider,
} from "antd";
import { UserOutlined, UploadOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  const [form, setForm] = useState({
    name: "Juan Pérez",
    email: "usuario@correo.com",
    avatar: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem("sessionUser");
    if (!stored) {
      router.push("/");
      return;
    }
    setUser(JSON.parse(stored));
  }, []);

  if (!user) return null;

  const handleSave = () => {
    console.log("Saving profile:", form);
    alert("Cambios guardados correctamente (placeholder)");
  };

  return (
    <div>
      <Title level={2}>Mi Perfil</Title>

      {/* MAIN CONTAINER */}
      <Card style={{ borderRadius: 12, padding: 24 }}>
        <Space style={{ width: "100%" }} direction="vertical" size={30}>
          
          {/* AVATAR SECTION */}
          <div style={{ textAlign: "center" }}>
            <Avatar
              size={120}
              src={form.avatar || undefined}
              icon={!form.avatar && <UserOutlined />}
              style={{
                marginBottom: 20,
                border: "3px solid #d9d9d9",
              }}
            />

            <Upload
              showUploadList={false}
              beforeUpload={(file) => {
                const img = URL.createObjectURL(file);
                setForm((prev) => ({ ...prev, avatar: img }));
                return false; // prevent actual upload
              }}
            >
              <Button icon={<UploadOutlined />}>Cambiar foto</Button>
            </Upload>
          </div>

          <Divider />

          {/* PERSONAL INFO */}
          <div>
            <Title level={4}>Información Personal</Title>

            <Space direction="vertical" style={{ width: "100%" }}>
              <div>
                <Text>Nombre completo</Text>
                <Input
                  size="large"
                  style={{ marginTop: 4, borderRadius: 10 }}
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div>
                <Text>Correo</Text>
                <Input
                  size="large"
                  style={{ marginTop: 4, borderRadius: 10 }}
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
            </Space>
          </div>

          <Divider />

          {/* PASSWORD CHANGE */}
          <div>
            <Title level={4}>Cambiar Contraseña</Title>

            <Space direction="vertical" style={{ width: "100%" }} size="large">
              <div>
                <Text>Nueva contraseña</Text>
                <Input.Password
                  size="large"
                  style={{ marginTop: 4, borderRadius: 10 }}
                  value={form.newPassword}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }))
                  }
                />
              </div>

              <div>
                <Text>Confirmar contraseña</Text>
                <Input.Password
                  size="large"
                  style={{ marginTop: 4, borderRadius: 10 }}
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                />
              </div>
            </Space>
          </div>

          <Divider />

          {/* SAVE BUTTON */}
          <div style={{ textAlign: "right" }}>
            <Button
              type="primary"
              size="large"
              style={{
                background: "#0c1f72",
                borderRadius: 10,
                paddingInline: 30,
              }}
              onClick={handleSave}
            >
              Guardar cambios
            </Button>
          </div>
        </Space>
      </Card>
    </div>
  );
}
