import { NextResponse } from "next/server";

import { createLead, listLeads } from "@/lib/storage";
import { LeadType } from "@/lib/types";

const LEAD_TYPES: LeadType[] = ["quick", "oneClick", "full", "quiz"];

export async function GET() {
  const leads = await listLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  const payload = await request.json();

  const hasName = typeof payload?.name === "string" && payload.name.trim().length > 0;
  const hasPhone = typeof payload?.phone === "string" && payload.phone.trim().length > 0;
  const hasType = LEAD_TYPES.includes(payload?.type);

  if (hasName === false || hasPhone === false || hasType === false) {
    return NextResponse.json(
      { message: "Заполните обязательные поля: имя, телефон и тип заявки." },
      { status: 400 },
    );
  }

  const lead = await createLead({
    type: payload.type,
    name: payload.name,
    phone: payload.phone,
    address: payload.address,
    comment: payload.comment,
    sofaType: payload.sofaType,
    size: payload.size,
    color: payload.color,
    budget: payload.budget,
  });

  return NextResponse.json({ lead }, { status: 201 });
}
