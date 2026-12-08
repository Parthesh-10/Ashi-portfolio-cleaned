interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request): Promise<Response> {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  const envStatus = {
    hasWebhookUrl: Boolean(webhookUrl),
    hasSecret: Boolean(secret),
  };

  try {
    let body: ContactPayload;
    try {
      body = (await request.json()) as ContactPayload;
    } catch {
      return Response.json(
        { ok: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    const website =
      typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
      return Response.json({ ok: true });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message =
      typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 1 || name.length > 100) {
      return Response.json(
        { ok: false, error: 'Name must be between 1 and 100 characters' },
        { status: 400 }
      );
    }

    if (
      email.length < 1 ||
      email.length > 200 ||
      !EMAIL_REGEX.test(email)
    ) {
      return Response.json(
        { ok: false, error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    if (message.length < 1 || message.length > 3000) {
      return Response.json(
        { ok: false, error: 'Message must be between 1 and 3000 characters' },
        { status: 400 }
      );
    }

    if (!webhookUrl || !secret) {
      console.error('[/api/contact] Missing env vars', envStatus);
      return Response.json(
        { ok: false, error: 'Could not save your message' },
        { status: 502 }
      );
    }

    const googleRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, name, email, message }),
      redirect: 'follow',
      cache: 'no-store',
    });

    const contentType = googleRes.headers.get('content-type') ?? 'unknown';
    const rawText = await googleRes.text();
    const bodyPreview = rawText.slice(0, 200);

    if (!googleRes.ok) {
      console.error('[/api/contact] Google webhook non-OK status', {
        ...envStatus,
        status: googleRes.status,
        contentType,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your message' },
        { status: 502 }
      );
    }

    let googleJson: { ok?: unknown } | null = null;
    try {
      googleJson = JSON.parse(rawText) as { ok?: unknown } | null;
    } catch {
      console.error('[/api/contact] Failed to parse Google response as JSON', {
        ...envStatus,
        status: googleRes.status,
        contentType,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your message' },
        { status: 502 }
      );
    }

    if (googleJson?.ok !== true) {
      console.error('[/api/contact] Google response ok !== true', {
        ...envStatus,
        status: googleRes.status,
        contentType,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your message' },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('[/api/contact] Unexpected error', {
      ...envStatus,
      errorName: err instanceof Error ? err.name : 'UnknownError',
    });
    return Response.json(
      { ok: false, error: 'Could not save your message' },
      { status: 502 }
    );
  }
}
