import { getBares } from "@/lib/db";

// GET /api/bares → lista de bares con sus cartas
export async function GET() {
  return Response.json(await getBares());
}
