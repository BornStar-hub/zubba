import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "ZUBBA booking is not connected yet. Configure the Supabase environment variables first." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const fields = ["passenger_name", "passenger_phone", "pickup", "destination"];
  for (const field of fields) {
    if (typeof body[field] !== "string" || !(body[field] as string).trim()) {
      return NextResponse.json({ error: `Please provide ${field.replace("_", " ")}.` }, { status: 400 });
    }
  }
  if ((body.passenger_name as string).length > 100 ||
      (body.passenger_phone as string).length > 25 ||
      (body.pickup as string).length > 250 ||
      (body.destination as string).length > 250 ||
      (typeof body.notes === "string" && body.notes.length > 300)) {
    return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase.from("ride_requests").insert({
    passenger_name: (body.passenger_name as string).trim(),
    passenger_phone: (body.passenger_phone as string).trim(),
    pickup: (body.pickup as string).trim(),
    destination: (body.destination as string).trim(),
    notes: typeof body.notes === "string" ? body.notes.trim() : null,
    status: "pending"
  }).select("id,status").single();

  if (error) {
    return NextResponse.json({ error: "We could not save your request. Please try again later." }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}