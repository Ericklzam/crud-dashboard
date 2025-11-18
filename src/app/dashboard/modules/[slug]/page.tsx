"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, Typography, Button, Spin } from "antd";
import { WidthProvider, Responsive, Layout } from "react-grid-layout";
import {
  TableOutlined,
  BarChartOutlined,
  FormOutlined,
  FontSizeOutlined,
  AlignLeftOutlined,
  TagOutlined,
  EditOutlined,
  BorderOutlined,
  LayoutOutlined,
  AppstoreOutlined,
  NumberOutlined,
} from "@ant-design/icons";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);
const { Title, Text, Paragraph } = Typography;

type ElementType =
  | "table"
  | "chart"
  | "form"
  | "title"
  | "paragraph"
  | "label"
  | "input"
  | "button"
  | "section"
  | "tabs"
  | "stepper";

type CanvasItem = {
  id: string;
  type: ElementType;
  content?: string;
  placeholder?: string;
  value?: string;
};

type ModuleSchema = {
  id: string;
  name: string;
  slug: string;
  roles: string[];
  icon: string;
  layout: Layout[];
  elements: CanvasItem[];
};

const MODULES_STORAGE_KEY = "customModules";

const loadModules = (): ModuleSchema[] => {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(MODULES_STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ModuleSchema[];
  } catch {
    return [];
  }
};

export default function ModuleViewPage() {
  const params = useParams();
  const router = useRouter();
  const { slug } = params as { slug: string };

  const [moduleData, setModuleData] = useState<ModuleSchema | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const modules = loadModules();
    const found = modules.find((m) => m.slug === slug);
    setModuleData(found || null);
    setLoading(false);
  }, [slug]);

  const renderElement = (item: CanvasItem | undefined) => {
    if (!item) return null;

    switch (item.type) {
      case "title":
        return (
          <div
            style={{
              borderRadius: 16,
              padding: 8,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <Title level={2} style={{ margin: 0 }}>
              {item.content || "Título"}
            </Title>
          </div>
        );

      case "paragraph":
        return (
          <div
            style={{
              borderRadius: 16,
              padding: 8,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <Paragraph style={{ margin: 0 }}>
              {item.content || "Párrafo"}
            </Paragraph>
          </div>
        );

      case "label":
        return (
          <div
            style={{
              borderRadius: 16,
              padding: 8,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <Text strong>{item.content || "Etiqueta"}</Text>
          </div>
        );

      case "input":
        return (
          <div
            style={{
              borderRadius: 16,
              padding: 8,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <input
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #d9d9d9",
              }}
              placeholder={item.placeholder || "Input"}
              readOnly
              value={item.value}
            />
          </div>
        );

      case "button":
        return (
          <div
            style={{
              borderRadius: 16,
              padding: 8,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <Button type="primary" block disabled>
              {item.content || "Botón"}
            </Button>
          </div>
        );

      case "table":
        return (
          <Card
            size="small"
            title={
              <span>
                <TableOutlined /> Tabla
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <Text type="secondary">Placeholder de tabla</Text>
          </Card>
        );

      case "chart":
        return (
          <Card
            size="small"
            title={
              <span>
                <BarChartOutlined /> Gráfica
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <div
              style={{
                background: "linear-gradient(135deg,#ddd,#bbb)",
                height: "60%",
                borderRadius: 12,
              }}
            />
          </Card>
        );

      case "form":
        return (
          <Card
            size="small"
            title={
              <span>
                <FormOutlined /> Formulario
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <div style={{ height: 30, background: "#eee", borderRadius: 8 }} />
          </Card>
        );

      case "section":
        return (
          <Card
            size="small"
            title={
              <span>
                <LayoutOutlined /> {item.content || "Sección"}
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <Text type="secondary">
              Sección de contenido (configurable desde el builder).
            </Text>
          </Card>
        );

      case "tabs":
        return (
          <Card
            size="small"
            title={
              <span>
                <AppstoreOutlined /> {item.content || "Pestañas"}
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <Button size="small">Tab 1</Button>
              <Button size="small">Tab 2</Button>
              <Button size="small">Tab 3</Button>
            </div>
            <Text type="secondary">
              Contenido de pestañas (solo visual en esta vista).
            </Text>
          </Card>
        );

      case "stepper":
        return (
          <Card
            size="small"
            title={
              <span>
                <NumberOutlined /> {item.content || "Stepper"}
              </span>
            }
            style={{ borderRadius: 16 }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <div
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  background: "#ff7a00",
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  background: "#d9d9d9",
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  background: "#d9d9d9",
                }}
              />
            </div>
          </Card>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div
        style={{
          height: "calc(100vh - 64px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div
        style={{
          height: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Title>No se encontró el módulo</Title>
        <Button onClick={() => router.push("/dashboard/builder")}>
          Volver al builder
        </Button>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "calc(100vh - 64px)",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <Title level={2}>{moduleData.name}</Title>
          <Text type="secondary">/modules/{moduleData.slug}</Text>
        </div>
        <Button onClick={() => router.push("/dashboard/builder")}>
          Editar en builder
        </Button>
      </div>

      <div
        style={{
          flex: 1,
          background: "#a0a0a0",
          borderRadius: 24,
          padding: 12,
          overflow: "auto",
        }}
      >
        <ResponsiveGridLayout
          className="layout"
          layouts={{ lg: moduleData.layout }}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 10, sm: 8, xs: 4, xxs: 2 }}
          rowHeight={60}
          margin={[16, 16]}
          isDraggable={false}
          isResizable={false}
          isDroppable={false}
        >
          {moduleData.layout.map((item) => (
            <div key={item.i}>
              {renderElement(
                moduleData.elements.find((el) => el.id === item.i)
              )}
            </div>
          ))}
        </ResponsiveGridLayout>
      </div>
    </div>
  );
}
