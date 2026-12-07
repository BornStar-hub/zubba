"use client";

import { FormEvent, useState } from "react";

type Result = { id: string; status: string };

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setResult(null);
    try {
      const response = await fetch("/api/rides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passenger_name: name, passenger_phone: phone, pickup, destination, notes })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not submit your request.");
      setResult(data);
      setName(""); setPhone(""); setPickup(""); setDestination(""); setNotes("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return (
    <section className="bookingCard" aria-labelledby="booking-title">
      <div className="cardHead">
        <div><div className="eyebrow">PASSENGER</div><h2 id="booking-title">Request a ride</h2></div>
        <span className="step">01 / REQUEST</span>
      </div>
      {result ? (
        <div className="successPanel">
          <div className="successIcon">✓</div>
          <h3>Request received</h3>
          <p>Your request reference is <strong>{result.id.slice(0, 8).toUpperCase()}</strong>.</p>
          <p className="muted">Status: {result.status}. A driver has not yet been assigned. Keep your phone available for contact.</p>
          <button className="primaryButton" onClick={() => setResult(null)}>Make another request</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label>Your name<input required minLength={2} value={name} onChange={e => setName(e.target.value)} placeholder="Name and surname" /></label>
          <label>Mobile number<input required inputMode="tel" pattern="[0-9+ ()-]{9,20}" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 07X XXX XXXX" /></label>
          <div className="twoCol">
            <label>Pickup location<input required value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Where should we collect you?" /></label>
            <label>Destination<input required value={destination} onChange={e => setDestination(e.target.value)} placeholder="Where are you going?" /></label>
          </div>
          <label>Additional details <span className="optional">OPTIONAL</span><textarea value={notes} onChange={e => setNotes(e.target.value)} maxLength={300} placeholder="Landmark, number of passengers, or other useful details" rows={3} /></label>
          <p className="privacyNote">Your details are used to coordinate this ride request. Do not enter payment details or sensitive personal information.</p>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="primaryButton" disabled={busy}>{busy ? "Sending request…" : "Submit ride request"}</button>
        </form>
      )}
    </section>
  );
}