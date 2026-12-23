import { NextResponse } from "next/server";

interface ReviewPayload {
  fullName?: string;
  email?: string;
  organization?: string;
  segment?: string;
  ehrSystem?: string;
  workflows?: string[];
  notes?: string;
  companyWebsite?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReviewPayload;

    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const organization = (body.organization ?? "").trim();
    const segment = (body.segment ?? "Clinics").trim();
    const ehrSystem = (body.ehrSystem ?? "").trim();
    const workflows = Array.isArray(body.workflows) ? body.workflows : [];
    const notes = (body.notes ?? "").trim();

    if (!fullName || !email || !organization || !notes) {
      return NextResponse.json(
        {
          error:
            "Please fill out name, work email, organization, and workflow notes.",
        },
        { status: 400 }
      );
    }

    const endpoint =
      process.env.FORMSPREE_ENDPOINT ?? "https://formspree.io/f/moewpynz";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: fullName,
        email,
        _replyto: email,
        _subject: `Workflow Review Request: ${organization} (${segment})`,
        organization,
        segment,
        ehrSystem: ehrSystem || "Not specified",
        workflows: workflows.length > 0 ? workflows.join(", ") : "Not specified",
        notes,
        targetInbox: "contact@greekroot.org",
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Formspree rejected the submission. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
