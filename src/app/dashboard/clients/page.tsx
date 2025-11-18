// app/(dashboard)/clients/page.tsx
"use client";

import { useMemo, useState } from "react";
import {
  Button,
  Input,
  Table,
  Space,
  Tag,
  Modal,
  Form,
  Select,
  Popconfirm,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Client } from "@/types/client";
import { initialClients } from "@/lib/mockClients";

const { Search } = Input;

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [form] = Form.useForm<Client>();

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const filteredClients = useMemo(() => {
    const text = searchText.toLowerCase().trim();
    if (!text) return clients;

    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(text) ||
        c.rfc.toLowerCase().includes(text) ||
        c.email.toLowerCase().includes(text)
    );
  }, [clients, searchText]);

  const openCreateModal = () => {
    setEditingClient(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (client: Client) => {
    setEditingClient(client);
    form.setFieldsValue(client);
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    message.success("Cliente eliminado");
  };

  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        if (editingClient) {
          // update
          setClients((prev) =>
            prev.map((c) =>
              c.id === editingClient.id
                ? { ...editingClient, ...values }
                : c
            )
          );
          message.success("Cliente actualizado");
        } else {
          // create
          const newClient: Client = {
            id: Date.now().toString(),
            name: values.name,
            rfc: values.rfc,
            email: values.email,
            status: values.status,
            createdAt: new Date().toISOString(),
          };
          setClients((prev) => [newClient, ...prev]);
          message.success("Cliente creado");
        }

        setModalOpen(false);
        setEditingClient(null);
        form.resetFields();
      })
      .catch(() => {
        // validation errors are handled by AntD
      });
  };

  const columns: ColumnsType<Client> = [
    {
      title: "Nombre",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "RFC",
      dataIndex: "rfc",
      key: "rfc",
    },
    {
      title: "Correo",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: Client["status"]) => (
        <Tag color={status === "active" ? "green" : "red"}>
          {status === "active" ? "Activo" : "Inactivo"}
        </Tag>
      ),
      filters: [
        { text: "Activo", value: "active" },
        { text: "Inactivo", value: "inactive" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Creado",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) =>
        new Date(date).toLocaleDateString("es-MX", {
          year: "numeric",
          month: "short",
          day: "2-digit",
        }),
      sorter: (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: "Acciones",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => openEditModal(record)}
          >
            Editar
          </Button>
          <Popconfirm
            title="¿Eliminar cliente?"
            description="Esta acción no se puede deshacer."
            okText="Sí, eliminar"
            cancelText="Cancelar"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
            >
              Eliminar
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ fontSize: 24, margin: 0 }}>Clientes</h1>
        <Space>
          <Search
            placeholder="Buscar por nombre, RFC o correo"
            allowClear
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: 260 }}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openCreateModal}
          >
            Nuevo cliente
          </Button>
        </Space>
      </div>

      <Table<Client>
        rowKey="id"
        columns={columns}
        dataSource={filteredClients}
        pagination={{ pageSize: 8 }}
      />

      <Modal
        title={editingClient ? "Editar cliente" : "Nuevo cliente"}
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          setEditingClient(null);
          form.resetFields();
        }}
        onOk={handleSubmit}
        okText={editingClient ? "Guardar cambios" : "Crear"}
        cancelText="Cancelar"
        destroyOnClose
      >
        <Form<Client>
          form={form}
          layout="vertical"
          initialValues={{
            status: "active",
          }}
        >
          <Form.Item
            label="Nombre"
            name="name"
            rules={[
              { required: true, message: "Ingresa el nombre del cliente" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="RFC"
            name="rfc"
            rules={[
              { required: true, message: "Ingresa el RFC" },
              {
                min: 12,
                message: "El RFC debe tener al menos 12 caracteres",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Correo"
            name="email"
            rules={[
              { required: true, message: "Ingresa el correo" },
              { type: "email", message: "Correo no válido" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Estado"
            name="status"
            rules={[{ required: true, message: "Selecciona un estado" }]}
          >
            <Select
              options={[
                { value: "active", label: "Activo" },
                { value: "inactive", label: "Inactivo" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
