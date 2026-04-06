import { NextResponse } from "next/server";

import { createOrder, listOrders } from "@/lib/storage";

export async function GET() {
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const payload = await request.json();

  const hasName = typeof payload?.name === "string" && payload.name.trim().length > 0;
  const hasPhone = typeof payload?.phone === "string" && payload.phone.trim().length > 0;
  const hasAddress = typeof payload?.address === "string" && payload.address.trim().length > 0;

  if (hasName === false || hasPhone === false || hasAddress === false) {
    return NextResponse.json(
      { message: "Укажите имя, телефон и адрес доставки." },
      { status: 400 },
    );
  }

  if (Array.isArray(payload?.items) === false || payload.items.length === 0) {
    return NextResponse.json({ message: "Корзина пуста." }, { status: 400 });
  }

  const order = await createOrder({
    name: payload.name,
    phone: payload.phone,
    address: payload.address,
    comment: payload.comment,
    items: payload.items,
    total: Number(payload.total) || 0,
  });

  return NextResponse.json({ order }, { status: 201 });
}
