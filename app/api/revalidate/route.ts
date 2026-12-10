import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const configuredSecret = process.env.SANITY_REVALIDATE_SECRET?.trim();

  if (configuredSecret) {
    const url = new URL(request.url);
    const querySecret = url.searchParams.get("secret");
    const headerSecret = request.headers.get("x-sanity-secret");
    const authHeader = request.headers.get("authorization");
    const bearerSecret = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;

    const providedSecret = headerSecret || bearerSecret || querySecret;
    if (providedSecret !== configuredSecret) {
      return NextResponse.json(
        { message: "Invalid revalidation secret." },
        { status: 401 }
      );
    }
  }

  let body: { _type?: string } | null = null;
  try {
    body = (await request.json()) as { _type?: string };
  } catch {
    body = null;
  }

  if (body?._type) {
    revalidateTag(body._type, "max");
  }
  revalidatePath("/", "layout");

  return NextResponse.json({
    revalidated: true,
    type: body?._type ?? null,
    now: Date.now(),
  });
}
