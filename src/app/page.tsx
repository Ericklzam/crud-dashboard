"use client";

import { useState } from "react";
import { Input, Button } from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });

  const handleLogin = () => {
    // Fake user roles — replace with API call later
    const users = {
      admin: { role: "admin" },
      employee: { role: "employee" },
      custom: { role: "custom" },
    };

    // if username matches one of these → login
    const selected = users[form.username.toLowerCase()];

    if (!selected) {
      alert("Usuario no encontrado");
      return;
    }

    // Save session
    localStorage.setItem("sessionUser", JSON.stringify(selected));

    // Redirect to dashboard
    router.push("/dashboard");
  };

  return (
    <div
      style={{
        background: "#e3e3e3",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: 400,
          padding: "60px 40px",
          background: "#0c1f72",
          borderRadius: 6,
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: 40, fontWeight: 400 }}>
          INICIO DE SESION
        </h1>

        {/* Username */}
        <label>Usuario</label>
        <Input
          size="large"
          prefix={<UserOutlined />}
          value={form.username}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, username: e.target.value }))
          }
          style={{
            borderRadius: 30,
            marginTop: 4,
            marginBottom: 20,
          }}
        />

        {/* Password */}
        <label>Contraseña</label>
        <Input
          size="large"
          prefix={<LockOutlined />}
          type={showPassword ? "text" : "password"}
          suffix={
            showPassword ? (
              <EyeInvisibleOutlined onClick={() => setShowPassword(false)} />
            ) : (
              <EyeOutlined onClick={() => setShowPassword(true)} />
            )
          }
          value={form.password}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, password: e.target.value }))
          }
          style={{
            borderRadius: 30,
            marginTop: 4,
            marginBottom: 30,
          }}
        />

        <Button
          type="primary"
          size="large"
          block
          onClick={handleLogin}
          style={{
            background: "#d16000",
            borderColor: "#d16000",
            borderRadius: 30,
            fontSize: 16,
            marginBottom: 20,
          }}
        >
          Ingresar
        </Button>

        <p style={{ textAlign: "center", margin: 0, opacity: 0.8 }}>
          Olvidé mi contraseña
        </p>
        <p style={{ textAlign: "center", marginTop: 10, opacity: 0.8 }}>
          No tengo una cuenta
        </p>
      </div>
    </div>
  );
}
