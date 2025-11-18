"use client";

import React, { useState, MouseEvent, useEffect } from "react";
import { AutoComplete, Button, Card, Divider, Form, Input, Select, Typography} from "antd";
import { WidthProvider, Responsive, Layout } from "react-grid-layout";
import * as Icons from "@ant-design/icons";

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
import { useRouter } from "next/navigation";

const ResponsiveGridLayout = WidthProvider(Responsive);
const { Title, Text, Paragraph } = Typography;

// ---------------- Types ----------------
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

type UserRole = "admin" | "employee" | "custom";

type ModuleSchema = {
  id: string;
  name: string;
  slug: string;
  roles: UserRole[];
  icon: string;
  layout: Layout[];
  elements: CanvasItem[];
};

const MODULES_STORAGE_KEY = "customModules";

// ------------- User Roles --------------
const USER_ROLES = [
  { label: "Admin", value: "admin" as UserRole },
  { label: "Empleado", value: "employee" as UserRole },
  { label: "Custom", value: "custom" as UserRole },
];

// ---------------------------------- Toolbox
const TOOLBOX_ELEMENTS: { type: ElementType; label: string; icon: React.ReactNode }[] =
  [
    { type: "table", label: "Tabla", icon: <TableOutlined /> },
    { type: "chart", label: "Gráfica", icon: <BarChartOutlined /> },
    { type: "form", label: "Formulario", icon: <FormOutlined /> },
    { type: "title", label: "Título", icon: <FontSizeOutlined /> },
    { type: "paragraph", label: "Párrafo", icon: <AlignLeftOutlined /> },
    { type: "label", label: "Etiqueta", icon: <TagOutlined /> },
    { type: "input", label: "Input", icon: <EditOutlined /> },
    { type: "button", label: "Botón", icon: <BorderOutlined /> },
    { type: "section", label: "Sección", icon: <LayoutOutlined /> },
    { type: "tabs", label: "Pestañas", icon: <AppstoreOutlined /> },
    { type: "stepper", label: "Stepper", icon: <NumberOutlined /> },
  ];

// -------------------------------- Icon Options
const iconOptions = Object.keys(Icons)
  .filter((name) => name.endsWith("Outlined"))
  .map((name) => {
    const IconComponent = (Icons as any)[name];
    return {
      value: name,
      label: (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <IconComponent />
          <span>{name}</span>
        </div>
      ),
    };
  });

// Helpers for localStorage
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

const saveModules = (modules: ModuleSchema[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(MODULES_STORAGE_KEY, JSON.stringify(modules));
};

// ============================================================
//                        MAIN PAGE
// ============================================================

export default function ModuleBuilderPage() {
  const [form] = Form.useForm();
  const router = useRouter();

  const [elements, setElements] = useState<Record<string, CanvasItem>>({});
  const [layout, setLayout] = useState<Layout[]>([]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [lastSavedSlug, setLastSavedSlug] = useState<string | null>(null);

  const selectedElement = selectedId ? elements[selectedId] : null;

  // preload slug suggestion
  useEffect(() => {
    if (!form.getFieldValue("slug")) {
      form.setFieldsValue({ slug: "nuevo-modulo" });
    }
  }, [form]);

  // ---------------- Update Element --------------------
  const updateElement = (id: string, updated: CanvasItem) => {
    setElements((prev) => ({
      ...prev,
      [id]: updated,
    }));
  };

  // ---------------- Drag From Toolbox -----------------
  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    type: ElementType
  ) => {
    e.dataTransfer.setData("application/element-type", type);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const type = e.dataTransfer.getData(
      "application/element-type"
    ) as ElementType;
    if (!type) return;

    const id = Date.now().toString();

    const newLayoutItem: Layout = {
      i: id,
      x: (layout.length * 4) % 12,
      y: Infinity,
      w: 4,
      h: 3,
    };

    setLayout((prev) => [...prev, newLayoutItem]);
    setElements((prev) => ({
      ...prev,
      [id]: { id, type },
    }));
    setSelectedId(id);
    setEditingId(null);
  };

  const handleCanvasClick = () => {
    setSelectedId(null);
    setEditingId(null);
  };

  const handleLayoutChange = (cur: Layout[]) => {
    setLayout(cur);
  };

  const wrapperStyle = (id: string): React.CSSProperties => ({
    border: selectedId === id ? "2px solid #ff7a00" : "2px solid transparent",
    borderRadius: 16,
    height: "100%",
    padding: 8,
    cursor: "pointer",
    background: "rgba(255,255,255,0.95)",
    boxSizing: "border-box",
  });

  const makeWrapperHandlers = (item: CanvasItem) => ({
    onClick: (e: MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();
      setSelectedId(item.id);
      setEditingId(null);
    },
    onDoubleClick: (e: MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();
      setSelectedId(item.id);
      if (
        item.type === "title" ||
        item.type === "paragraph" ||
        item.type === "label" ||
        item.type === "button"
      ) {
        setEditingId(item.id);
      }
    },
    style: wrapperStyle(item.id),
  });

  // ---------------- Delete / Duplicate ----------------
  const handleDeleteSelected = () => {
    if (!selectedElement) return;
    const id = selectedElement.id;

    setLayout((prev) => prev.filter((l) => l.i !== id));
    setElements((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    setSelectedId(null);
    setEditingId(null);
  };

  const handleDuplicateSelected = () => {
    if (!selectedElement) return;
    const id = selectedElement.id;
    const origLayout = layout.find((l) => l.i === id);
    const newId = `${id}_${Date.now()}`;

    const newLayoutItem: Layout = {
      i: newId,
      x: origLayout ? (origLayout.x + 1) % 12 : 0,
      y: origLayout ? origLayout.y : Infinity,
      w: origLayout?.w ?? 4,
      h: origLayout?.h ?? 3,
    };

    setLayout((prev) => [...prev, newLayoutItem]);
    setElements((prev) => ({
      ...prev,
      [newId]: {
        ...selectedElement,
        id: newId,
      },
    }));
    setSelectedId(newId);
    setEditingId(null);
  };

  // ---------------- Render Grid Items ------------------
  const renderElement = (item: CanvasItem | undefined) => {
    if (!item) return null;

    const handlers = makeWrapperHandlers(item);

    switch (item.type) {
      case "title":
        return (
          <div {...handlers}>
            <Title
              level={2}
              style={{ margin: 0 }}
              editable={{
                editing: editingId === item.id,
                onChange: (val) =>
                  updateElement(item.id, { ...item, content: val }),
                onEnd: () => setEditingId(null),
              }}
            >
              {item.content || "Título"}
            </Title>
          </div>
        );

      case "paragraph":
        return (
          <div {...handlers}>
            <Paragraph
              style={{ margin: 0 }}
              editable={{
                editing: editingId === item.id,
                onChange: (val) =>
                  updateElement(item.id, { ...item, content: val }),
                onEnd: () => setEditingId(null),
              }}
            >
              {item.content || "Párrafo editable…"}
            </Paragraph>
          </div>
        );

      case "label":
        return (
          <div {...handlers}>
            <Text
              strong
              editable={{
                editing: editingId === item.id,
                onChange: (val) =>
                  updateElement(item.id, { ...item, content: val }),
                onEnd: () => setEditingId(null),
              }}
            >
              {item.content || "Etiqueta"}
            </Text>
          </div>
        );

      case "input":
        return (
          <div {...handlers}>
            <Input
              placeholder={item.placeholder || "Placeholder…"}
              onChange={(e) =>
                updateElement(item.id, {
                  ...item,
                  value: e.target.value,
                })
              }
            />
          </div>
        );

      case "button":
        return (
          <div {...handlers}>
            {editingId === item.id ? (
              <Input
                autoFocus
                defaultValue={item.content || "Botón"}
                onBlur={(e) => {
                  updateElement(item.id, {
                    ...item,
                    content: e.target.value,
                  });
                  setEditingId(null);
                }}
                onPressEnter={(e) => {
                  const target = e.target as HTMLInputElement;
                  updateElement(item.id, {
                    ...item,
                    content: target.value,
                  });
                  setEditingId(null);
                }}
              />
            ) : (
              <Button type="primary" block>
                {item.content || "Botón"}
              </Button>
            )}
          </div>
        );

      case "table":
        return (
          <Card size="small" title="Tabla" {...handlers}>
            <Text type="secondary">Placeholder de tabla</Text>
          </Card>
        );

      case "chart":
        return (
          <Card size="small" title="Gráfica" {...handlers}>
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
          <Card size="small" title="Formulario" {...handlers}>
            <div style={{ height: 30, background: "#eee", borderRadius: 8 }} />
          </Card>
        );

      case "section":
        return (
          <div {...handlers}>
            <Card
              size="small"
              title={item.content || "Sección"}
              bordered
              style={{ borderRadius: 12 }}
            >
              <Text type="secondary">
                Aquí puedes agrupar otros elementos (futuro: nesting).
              </Text>
            </Card>
          </div>
        );

      case "tabs":
        return (
          <div {...handlers}>
            <Card
              size="small"
              title={item.content || "Pestañas"}
              style={{ borderRadius: 12 }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <Button size="small">Tab 1</Button>
                <Button size="small" type="default">
                  Tab 2
                </Button>
                <Button size="small" type="dashed">
                  Tab 3
                </Button>
              </div>
              <Text type="secondary">
                Contenido de pestañas (configurable más adelante).
              </Text>
            </Card>
          </div>
        );

      case "stepper":
        return (
          <div {...handlers}>
            <Card
              size="small"
              title={item.content || "Stepper"}
              style={{ borderRadius: 12 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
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
              <Text type="secondary">
                Flujo multi-step (futuro: configuración por pasos).
              </Text>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  // ---------------- Save Module JSON ------------------
  const handleCreateModule = () => {
    const values = form.getFieldsValue() as {
      name: string;
      slug: string;
      roles: UserRole[];
      icon: string;
    };

    const modules = loadModules();
    const existingIndex = modules.findIndex((m) => m.slug === values.slug);

    const schema: ModuleSchema = {
      id: existingIndex >= 0 ? modules[existingIndex].id : Date.now().toString(),
      name: values.name,
      slug: values.slug,
      roles: values.roles || [],
      icon: values.icon || "AppstoreOutlined",
      layout,
      elements: Object.values(elements),
    };

    if (existingIndex >= 0) {
      modules[existingIndex] = schema;
    } else {
      modules.push(schema);
    }

    saveModules(modules);
    setLastSavedSlug(schema.slug);
    console.log("Saved module:", schema);
  };

  const handleGoToModule = () => {
    if (!lastSavedSlug) return;
    router.push(`/dashboard/modules/${lastSavedSlug}`);
  };

  // ============================================================
  //                        PROPERTIES PANEL
  // ============================================================

  const renderPropertiesPanel = () => {
    if (!selectedElement)
      return (
        <div
          style={{
            background: "#5a5a5a",
            padding: 20,
            borderRadius: 20,
            height: "100%",
            overflowY: "auto",
          }}
        >
          <Title level={3} style={{ color: "white", textAlign: "center" }}>
            ELEMENTOS
          </Title>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            {TOOLBOX_ELEMENTS.map((el) => (
              <div
                key={el.type}
                draggable
                onDragStart={(e) => handleDragStart(e, el.type)}
                style={{
                  background: "#8c8c8c",
                  height: 80,
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  cursor: "grab",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                }}
              >
                {el.icon}
                <span style={{ fontSize: 11 }}>{el.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    // ---------------- EDIT PANEL FOR SELECTED ELEMENT ----------------
    return (
      <div
        style={{
          background: "#404040",
          padding: 24,
          borderRadius: 20,
          height: "100%",
          overflowY: "auto",
          color: "white",
        }}
      >
        <Title level = {3} style={{ color: "white" }}>
          Propiedades
        </Title>

        <Divider style={{ borderColor: "#777" }} />

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <Button danger onClick={handleDeleteSelected}>
            Eliminar
          </Button>
          <Button onClick={handleDuplicateSelected}>Duplicar</Button>
        </div>

        {["title", "paragraph", "label", "button", "section", "tabs", "stepper"].includes(
          selectedElement.type
        ) && (
          <Form layout="vertical">
            <Form.Item label="Texto">
              <Input
                value={selectedElement.content || ""}
                onChange={(e) =>
                  updateElement(selectedElement.id, {
                    ...selectedElement,
                    content: e.target.value,
                  })
                }
              />
            </Form.Item>
          </Form>
        )}

        {selectedElement.type === "input" && (
          <Form layout="vertical">
            <Form.Item label="Placeholder">
              <Input
                value={selectedElement.placeholder || ""}
                onChange={(e) =>
                  updateElement(selectedElement.id, {
                    ...selectedElement,
                    placeholder: e.target.value,
                  })
                }
              />
            </Form.Item>
          </Form>
        )}

        {/* Future: table/chart/form advanced settings */}
      </div>
    );
  };

  // ============================================================
  //                           RENDER
  // ============================================================

  return (
    <>
      <div
        style={{
          height: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* TOP FORM */}
        <Card
          style={{
            borderRadius: 24,
            background: "#b0b0b0",
            marginBottom: 8,
          }}
          bodyStyle={{ padding: "16px 24px" }}
        >
          <Form
            layout="inline"
            form={form}
            initialValues={{
              name: "",
              slug: "nuevo-modulo",
              roles: ["admin"],
              icon: "AppstoreOutlined",
            }}
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Form.Item label="Nombre" name="name">
                <Input style={{ borderRadius: 999, width: 180 }} />
              </Form.Item>

              <Form.Item label="Slug" name="slug">
                <Input
                  style={{ borderRadius: 999, width: 160 }}
                  addonBefore="/modules/"
                />
              </Form.Item>

              <Form.Item label="Usuario" name="roles">
                <Select
                  mode="multiple"
                  style={{ width: 220 }}
                  options={USER_ROLES}
                />
              </Form.Item>

              <Form.Item label="Icono" name="icon">
                <AutoComplete
                  style={{ width: 220 }}
                  placeholder="Buscar icono..."
                  options={iconOptions}
                  filterOption={(input, option) =>
                    (option?.value as string)
                      ?.toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
              </Form.Item>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <Form.Item>
                <Button
                  type="primary"
                  onClick={handleCreateModule}
                  style={{
                    borderRadius: 999,
                    paddingInline: 26,
                    background: "#ff7a00",
                    borderColor: "#ff7a00",
                  }}
                >
                  Guardar
                </Button>
              </Form.Item>

              <Form.Item>
                <Button
                  disabled={!lastSavedSlug}
                  onClick={handleGoToModule}
                  style={{ borderRadius: 999, paddingInline: 26 }}
                >
                  Ver módulo
                </Button>
              </Form.Item>
            </div>
          </Form>
        </Card>

        {/* MAIN AREA: CANVAS + RIGHT PANEL */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "minmax(0, 3fr) 320px",
            gap: 12,
          }}
        >
          {/* CANVAS */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={handleCanvasClick}
            style={{
              background: "#a0a0a0",
              borderRadius: 24,
              padding: 12,
              overflow: "auto",
            }}
          >
            <ResponsiveGridLayout
              className="layout"
              layouts={{ lg: layout }}
              breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
              cols={{ lg: 12, md: 10, sm: 8, xs: 4, xxs: 2 }}
              rowHeight={60}
              margin={[16, 16]}
              onLayoutChange={handleLayoutChange}
            >
              {layout.map((item) => (
                <div key={item.i} className="grid-item">
                  {renderElement(elements[item.i])}
                </div>
              ))}
            </ResponsiveGridLayout>
          </div>

          {/* RIGHT TOOLBOX / PROPERTIES */}
          {renderPropertiesPanel()}
        </div>
      </div>

      {/* GLOBAL STYLES FOR HOVER, DRAG, RESIZE HANDLES */}
      <style jsx global>{`
        .react-grid-item {
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .react-grid-item:hover {
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
          transform: translateY(-2px);
        }
        .react-grid-item.react-draggable-dragging {
          z-index: 2000;
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
        }
        .react-grid-item.react-grid-placeholder {
          background: rgba(255, 122, 0, 0.35);
          border-radius: 16px;
        }
        .react-resizable-handle {
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .react-grid-item:hover .react-resizable-handle {
          opacity: 1;
        }
      `}</style>
    </>
  );
}
