import BookingForm from "@/components/BookingForm";

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ZUBBA home"><span className="brandMark">Z</span><span>ZUBBA</span></a>
        <span className="area">HAMMANSKRAAL · TEMBA</span>
      </header>
      <section className="hero">
        <div className="eyebrow">LOCAL TRANSPORT, WITH ACCOUNTABILITY</div>
        <h1>Your journey.<br /><span>Your choice.</span></h1>
        <p className="intro">Request a ride from a ZUBBA driver in your area. Clear trip details, direct communication and accountable journeys.</p>
      </section>
      <BookingForm />
      <footer> ZUBBA · Safer rides. Verified people. Accountable journeys.</footer>
    </main>
  );
}