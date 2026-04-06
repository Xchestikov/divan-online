import { NextResponse } from "next/server";

import { updateLeadStatus } from "@/lib/storage";
import { LeadStatus } from "@/lib/types";

const STATUSES: LeadStatus[] = ["new", "in_progress", "done"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const payload = await request.json();

  if (STATUSES.includes(payload?.status) === false) {
    return NextResponse.json({ message: "Некорректный статус" }, { status: 400 });
  }

  const updated = await updateLeadStatus(id, payload.status);

  if (updated === null) {
    return NextResponse.json({ message: "Заявка не найдена" }, { status: 404 });
  }

  return NextResponse.json({ lead: updated });
}
