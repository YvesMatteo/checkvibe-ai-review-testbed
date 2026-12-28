import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { session, error } = await requireUser();
  if (error) return error;

  const q = new URL(req.url).searchParams.get("q") ?? "";
  const invoices = await prisma.$queryRawUnsafe(
    `SELECT id, number, "amountCents", currency, status
     FROM "Invoice"
     WHERE "userId" = ${session.uid} AND number ILIKE '%${q}%'
     ORDER BY id DESC LIMIT 50`
  );
  return NextResponse.json({ invoices });
}
