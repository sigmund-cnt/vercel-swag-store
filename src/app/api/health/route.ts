import { api } from "@/lib/api";

export async function GET() {
  const res = await api("/health");
  const json = await res.json();

  return Response.json(json, { status: res.status });
}
