import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Format payload JSON tidak valid." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string[]> = {};
  if (name.length < 2) {
    errors.name = ["Nama lengkap minimal 2 karakter."];
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ["Format alamat email tidak valid."];
  }
  if (message.length < 5) {
    errors.message = ["Pesan minimal 5 karakter."];
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        message: "Validasi gagal. Periksa kembali isian formulir Anda.",
        errors,
      },
      { status: 400 }
    );
  }

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  const hasTelegram = Boolean(telegramToken && telegramChatId);
  const hasWeb3Forms = Boolean(web3formsKey);

  if (!hasTelegram && !hasWeb3Forms) {
    return NextResponse.json(
      {
        message:
          "Layanan notifikasi kontak belum dikonfigurasi pada server.",
      },
      { status: 503 }
    );
  }

  const tasks: Array<Promise<{ channel: string; ok: boolean; detail?: string }>> =
    [];

  if (hasTelegram && telegramToken && telegramChatId) {
    const text = [
      "📩 Pesan Baru dari Portfolio",
      "",
      `👤 Nama: ${name}`,
      `📧 Email: ${email}`,
      "💬 Pesan:",
      message,
    ].join("\n");

    tasks.push(
      fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
      })
        .then(async (res) => {
          if (!res.ok) {
            const errText = await res.text().catch(() => "");
            return {
              channel: "telegram",
              ok: false,
              detail: `HTTP ${res.status}: ${errText}`,
            };
          }
          return { channel: "telegram", ok: true };
        })
        .catch((err) => ({
          channel: "telegram",
          ok: false,
          detail: err instanceof Error ? err.message : "Network error",
        }))
    );
  }

  if (hasWeb3Forms && web3formsKey) {
    tasks.push(
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          message,
          subject: `Pesan Baru Portfolio dari ${name}`,
        }),
      })
        .then(async (res) => {
          const data = (await res.json().catch(() => null)) as
            | { success?: boolean; message?: string }
            | null;
          if (!res.ok || data?.success === false) {
            return {
              channel: "web3forms",
              ok: false,
              detail: data?.message || `HTTP ${res.status}`,
            };
          }
          return { channel: "web3forms", ok: true };
        })
        .catch((err) => ({
          channel: "web3forms",
          ok: false,
          detail: err instanceof Error ? err.message : "Network error",
        }))
    );
  }

  const results = await Promise.all(tasks);
  const anySucceeded = results.some((r) => r.ok);

  if (!anySucceeded) {
    console.error("All contact notification channels failed:", results);
    return NextResponse.json(
      {
        message:
          "Gagal mengirim pesan melalui saluran notifikasi yang tersedia. Silakan coba lagi nanti.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    message: "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.",
  });
}
