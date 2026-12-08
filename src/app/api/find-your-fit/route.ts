type FieldValue = string | string[];

interface FindYourFitPayload {
  fields?: unknown;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateFields(
  raw: unknown
): Record<string, FieldValue> | null {
  if (!isPlainObject(raw)) return null;

  const entries = Object.entries(raw);
  if (entries.length > 20) return null;

  const sanitized: Record<string, FieldValue> = {};

  for (const [key, val] of entries) {
    if (key.length < 1 || key.length > 60) return null;

    if (typeof val === 'string') {
      if (val.length > 500) return null;
      sanitized[key] = val;
    } else if (Array.isArray(val)) {
      if (val.length > 10) return null;
      const items: string[] = [];
      for (const item of val) {
        if (typeof item !== 'string' || item.length > 500) return null;
        items.push(item);
      }
      sanitized[key] = items;
    } else {
      return null;
    }
  }

  return sanitized;
}

export async function POST(request: Request): Promise<Response> {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;

  try {
    let body: FindYourFitPayload;
    try {
      body = (await request.json()) as FindYourFitPayload;
    } catch {
      return Response.json(
        { ok: false, error: 'Invalid data' },
        { status: 400 }
      );
    }

    const validatedFields = validateFields(body?.fields);
    if (!validatedFields) {
      return Response.json(
        { ok: false, error: 'Invalid data' },
        { status: 400 }
      );
    }

    if (!webhookUrl || !secret) {
      console.error('[/api/find-your-fit] Missing env vars', {
        hasWebhookUrl: Boolean(webhookUrl),
        hasSecret: Boolean(secret),
      });
      return Response.json(
        { ok: false, error: 'Could not save your answers' },
        { status: 502 }
      );
    }

    const fieldsWithSource: Record<string, FieldValue> = {
      ...validatedFields,
      Source: '/services find your fit',
    };

    const googleRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, fields: fieldsWithSource }),
      redirect: 'follow',
      cache: 'no-store',
    });

    const rawText = await googleRes.text();
    const bodyPreview = rawText.slice(0, 200);

    if (!googleRes.ok) {
      console.error('[/api/find-your-fit] Google webhook non-OK status', {
        status: googleRes.status,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your answers' },
        { status: 502 }
      );
    }

    let googleJson: { ok?: unknown } | null = null;
    try {
      googleJson = JSON.parse(rawText) as { ok?: unknown } | null;
    } catch {
      console.error('[/api/find-your-fit] Failed to parse Google response', {
        status: googleRes.status,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your answers' },
        { status: 502 }
      );
    }

    if (googleJson?.ok !== true) {
      console.error('[/api/find-your-fit] Google response ok !== true', {
        status: googleRes.status,
        bodyPreview,
      });
      return Response.json(
        { ok: false, error: 'Could not save your answers' },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('[/api/find-your-fit] Unexpected error', {
      errorName: err instanceof Error ? err.name : 'UnknownError',
    });
    return Response.json(
      { ok: false, error: 'Could not save your answers' },
      { status: 502 }
    );
  }
}
