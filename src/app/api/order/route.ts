import { NextResponse } from "next/server";

// Env variables
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function POST(req: Request) {
  try {
    // JSON data olish
    const body = await req.json();
    const { name, phone, cart } = body;

    // Data tekshirish
    if (!name || !phone || !cart || !Array.isArray(cart) || cart.length === 0) {
      return NextResponse.json(
        { error: "Incomplete data: name, phone yoki cart bo‘sh" },
        { status: 400 }
      );
    }

    // Telegram xabarini tayyorlash
    const productsList = cart
      .map((item: any, index: number) => `${index + 1}. ${item.name} x${item.qty}`)
      .join("\n");

    const message = `📦 Yangi zakaz!\n\nIsm: ${name}\nTelefon: ${phone}\n\nMahsulotlar:\n${productsList}`;

    // Telegram API ga yuborish
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
        }),
      }
    );

    const telegramData = await telegramRes.json();

    if (!telegramRes.ok || !telegramData.ok) {
      console.error("Telegram error:", telegramData);
      throw new Error(telegramData.description || "Telegram API error");
    }

    return NextResponse.json({ ok: true, result: telegramData });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
