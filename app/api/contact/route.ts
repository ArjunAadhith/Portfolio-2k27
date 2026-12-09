import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const project = typeof body?.project === 'string' ? body.project.trim() : '';

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please share your name.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!project || project.length < 6) {
      return NextResponse.json({ error: 'Please include a few words about your project or role.' }, { status: 400 });
    }

    // Optional webhook / email forwarding hook when deployed with CONTACT_WEBHOOK_URL
    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          project,
          receivedAt: new Date().toISOString(),
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks, ${name} — your note is logged. Arjun will reply to ${email} soon.`,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
