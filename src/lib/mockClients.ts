// lib/mockClients.ts
import { Client } from "@/types/client";

export const initialClients: Client[] = [
  {
    id: "1",
    name: "Empresa Alpha",
    rfc: "ALP010101ABC",
    email: "contacto@alpha.com",
    status: "active",
    createdAt: "2023-10-01T10:00:00.000Z",
  },
  {
    id: "2",
    name: "Servicios Beta",
    rfc: "BET020202XYZ",
    email: "info@beta.mx",
    status: "inactive",
    createdAt: "2023-11-15T09:30:00.000Z",
  },
];
