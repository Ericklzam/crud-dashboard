export interface Client {
  id: string;
  name: string;
  rfc: string;
  email: string;
  status: "active" | "inactive";
  createdAt: string; // ISO date
}
