import { NextResponse } from "next/server"
import { appendFile, mkdir } from "node:fs/promises"
import path from "node:path"

/**
 * Contact-form endpoint. LuSa has not supplied a CRM, booking system or SMTP credentials yet, so
 * submissions are appended to a local, gitignored JSONL file and the client should also continue on
 * WhatsApp. Swap this for a real backend or email integration once credentials exist — the request
 * shape won't need to change.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 })
  }

  const required = ["name", "phone", "service", "location", "message"]
  for (const field of required) {
    if (typeof body[field] !== "string" || !(body[field] as string).trim()) {
      return NextResponse.json({ ok: false, error: `Missing field: ${field}` }, { status: 400 })
    }
  }

  const entry = {
    receivedAt: new Date().toISOString(),
    name: String(body.name).slice(0, 200),
    phone: String(body.phone).slice(0, 50),
    email: typeof body.email === "string" ? body.email.slice(0, 200) : "",
    service: String(body.service).slice(0, 200),
    location: String(body.location).slice(0, 200),
    preferredDate: typeof body.preferredDate === "string" ? body.preferredDate.slice(0, 50) : "",
    message: String(body.message).slice(0, 2000),
  }

  try {
    const dir = path.join(process.cwd(), "data")
    await mkdir(dir, { recursive: true })
    await appendFile(path.join(dir, "enquiries.jsonl"), `${JSON.stringify(entry)}\n`, "utf8")
  } catch (err) {
    console.error("Failed to record enquiry", err)
    return NextResponse.json({ ok: false, error: "Could not save your enquiry. Please WhatsApp or call us instead." }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
