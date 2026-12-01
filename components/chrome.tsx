import Link from "next/link";
import { Sparkle, Phone, Clock, MapPin } from "lucide-react";

export function TopStrip() {
  return (
    <div className="top-strip">
      <div className="wrap">
        <span><Phone size={12} style={{ display: "inline", marginRight: 6 }} />+880 1794-441264</span>
        <span><Clock size={12} style={{ display: "inline", marginRight: 6 }} />শনি–বৃহস্পতি · ১০টা–৮টা</span>
        <span><MapPin size={12} style={{ display: "inline", marginRight: 6 }} />বনানী, ঢাকা</span>
      </div>
    </div>
  );
}

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="logo">
          <span className="logo-mark"><Sparkle size={20} /></span>
          <span>
            <b>Smile Care</b>
            <span>Dental · Banani, Dhaka</span>
          </span>
        </Link>
        <nav className="menu">
          <Link href="/services">Services</Link>
          <Link href="/doctors">Doctors</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/appointment" className="cta">Book appointment</Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "#fff", marginBottom: 10 }}>Smile Care Dental</p>
          <p>বনানী, ঢাকার একটি আধুনিক ডেন্টাল ক্লিনিক। ২০১২ সাল থেকে ১২,০০০+ রোগীর সেবা।</p>
        </div>
        <div>
          <h4>Services</h4>
          <Link href="/services">Check-up</Link>
          <Link href="/services">Scaling</Link>
          <Link href="/services">Root canal</Link>
          <Link href="/services">Braces</Link>
          <Link href="/services">Implants</Link>
        </div>
        <div>
          <h4>Clinic</h4>
          <Link href="/doctors">Our doctors</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/appointment">Book online</Link>
        </div>
        <div>
          <h4>Visit</h4>
          <p>বাড়ি ২৭, রোড ১১<br />বনানী, ঢাকা ১২১৩</p>
          <p>+880 1794-441264</p>
          <p>appointment@smilecare.example</p>
        </div>
      </div>
      <div className="wrap bottom">
        <span>© {new Date().getFullYear()} Smile Care Dental. Demo website.</span>
        <span>Built by Mohammed Mainuddin · mainuddin.com.bd</span>
      </div>
    </footer>
  );
}

export function DemoBar() {
  const t = encodeURIComponent("ডেন্টাল ক্লিনিক");
  return (
    <div className="demobar">
      <span>Live demo by Mohammed Mainuddin · Want a site like this?</span>
      <a className="solid" href={`https://wa.me/8801794441264?text=আমি%20${t}%20এর%20ডেমোটি%20নিয়ে%20কথা%20বলতে%20চাই`} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href="https://mainuddin.com.bd/website?utm_source=demo&demo=02-dental-clinic" target="_blank" rel="noreferrer">Packages</a>
    </div>
  );
}
