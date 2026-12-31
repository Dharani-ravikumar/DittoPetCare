const GOOGLE_SCRIPT_URL =
 "https://script.google.com/macros/s/AKfycbxPs-6891RodbOvv61T7sPe8Y5KSUBGdO3f64RNeVWELAJo3vh-s8jCz-BX0BKTenul/exec";
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch (error) {
    return Response.json({ error: "Invalid order request." }, { status: 400 });
  }

  if (
    !isRecord(payload) ||
    payload.type !== "order" ||
    !isRecord(payload.order) ||
    !isRecord(payload.order.customer) ||
    !Array.isArray(payload.order.items) ||
    payload.order.items.length === 0
  ) {
    return Response.json({ error: "Order details are incomplete." }, { status: 400 });
  }

  let upstreamResponse: Response;

  try {
    upstreamResponse = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Could not reach the order email service:", error);
    return Response.json(
      { error: "We could not reach the email service. Please try again." },
      { status: 502 }
    );
  }

  const responseText = await upstreamResponse.text();
  let result: unknown;

  try {
    result = JSON.parse(responseText);
  } catch {
    const contentType = upstreamResponse.headers.get("content-type") || "unknown";
    console.error("Order email service returned a non-JSON response:", {
      status: upstreamResponse.status,
      contentType,
    });
    return Response.json(
      {
        error:
          "Apps Script returned a non-JSON response. Check that the Web app is deployed as a new version with access set to Anyone.",
      },
      { status: 502 }
    );
  }

  if (
    !upstreamResponse.ok ||
    !isRecord(result) ||
    result.success !== true
  ) {
    console.error("Order email service rejected the order:", result);
    const errorMessage =
      isRecord(result) && typeof result.message === "string"
        ? result.message.slice(0, 250)
        : `Order email service returned HTTP ${upstreamResponse.status}.`;

    return Response.json(
      { error: `Order emails could not be sent: ${errorMessage}` },
      { status: 502 }
    );
  }

  return Response.json({ success: true });
}
