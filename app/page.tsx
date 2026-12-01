import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, HeartPulse, Star } from "lucide-react";
import { services, doctors, money, faqs } from "@/lib/clinic";
import { Booking } from "@/components/booking";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="blob" style={{ width: 340, height: 340, background: "#cdeee6", top: -80, right: 120 }} />
        <div className="blob" style={{ width: 260, height: 260, background: "#f6e3c7", bottom: -60, left: -60 }} />
        <div className="wrap grid">
          <div>
            <span className="pill"><span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--teal)" }} /> আজ ৩টি স্লট খালি আছে</span>
            <h1>দাঁতের যত্ন, <span>একটু ভিন্নভাবে।</span></h1>
            <p className="lead">
              বনানীর স্মাইল কেয়ার ডেন্টালে আমরা বিশ্বাস করি চিকিৎসা মানে শুধু যন্ত্র নয় — বোঝাপড়া। প্রথম পরীক্ষা থেকে চিকিৎসার প্রতিটি ধাপ, সময় নিয়ে ব্যাখ্যা করা হয়।
            </p>
            <div className="hero-actions">
              <Link href="/appointment" className="cta">অ্যাপয়েন্টমেন্ট নিন</Link>
              <Link href="/services" className="cta-ghost">সেবাগুলো দেখুন</Link>
            </div>
            <div className="trust-row">
              <div><strong>১২,০০০+</strong>রোগীর সেবা</div>
              <div><strong>৪.৯/৫</strong>গুগল রেটিং</div>
              <div><strong>১৪</strong>বছরের অভিজ্ঞতা</div>
              <div><strong>৬</strong>বিশেষজ্ঞ ডাক্তার</div>
            </div>
          </div>
          <Booking compact />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>চিকিৎসা, যা আপনার ব্যস্ততার সাথে খাপ খায়।</h2>
              <p>প্রতিটি সেবার আগে খরচ, সময় ও বিকল্প ব্যাখ্যা করা হয় — সিদ্ধান্ত আপনার।</p>
            </div>
            <Link href="/services" className="cta-ghost">সব সেবা</Link>
          </div>
          <div className="cards">
            {services.slice(0, 6).map((s) => (
              <div className="card" key={s.slug}>
                <div className="ico"><CheckCircle2 size={20} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <p className="price-tag">{money(s.price)} · {s.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">Our doctors</p><h2>যাঁরা আপনার দেখভাল করবেন।</h2></div><Link href="/doctors" className="cta-ghost">সব ডাক্তার</Link></div>
          <div className="cards">
            {doctors.map((d) => (
              <div className="doc" key={d.slug}>
                <Image src={d.photo} alt={d.name} width={96} height={96} />
                <h3>{d.name}</h3>
                <p className="spec">{d.role}</p>
                <p className="meta">{d.degree}</p>
                <p className="meta">{d.chamber}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">How it works</p><h2>চার ধাপে চিকিৎসা।</h2></div></div>
          <div className="steps">
            {[
              { t: "বুকিং", d: "অনলাইনে স্লট নিন — ফোনে অপেক্ষা নয়।" },
              { t: "পরীক্ষা", d: "ডিজিটাল এক্স-রে ও মৌখিক পরীক্ষা, ২০ মিনিট।" },
              { t: "পরিকল্পনা", d: "লিখিত খরচ ও সময়সূচি — কোনো লুকানো চার্জ নেই।" },
              { t: "ফলোআপ", d: "চিকিৎসার ৭ দিন পর কল, প্রয়োজনে ফ্রি রিভিউ।" },
            ].map((s) => <div className="step" key={s.t}><h4>{s.t}</h4><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="banner">
            <div>
              <h2>প্রথম পরামর্শ ফ্রি — শুধু আপনার শহরে।</h2>
              <p>বনানী ও আশপাশের এলাকার রোগীদের জন্য প্রথম পরীক্ষা ও পরামর্শ বিনামূল্যে। কোনো অগ্রিম পেমেন্ট নেই।</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <Link href="/appointment" className="cta" style={{ background: "#8fd0c2", color: "#0c2b26" }}>স্লট নিন</Link>
              <a href="https://wa.me/8801794441264" className="cta-ghost" style={{ borderColor: "#8fd0c2", color: "#cfe6e0" }}>WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <p className="eyebrow">Why patients stay</p>
            <h2 style={{ fontSize: 34, margin: "10px 0 18px" }}>তিনটি কারণে রোগীরা ফিরে আসেন।</h2>
            {[
              { i: ShieldCheck, t: "স্টেরাইল প্রোটোকল", d: "প্রতিটি যন্ত্র অটোক্লেভে স্টেরিলাইজ, প্রতি রোগীর জন্য আলাদা কিট।" },
              { i: HeartPulse, t: "ব্যথাহীন পদ্ধতি", d: "আধুনিক অ্যানেস্থেসিয়া ও ধীরে কাজ — ভয় কাটে।" },
              { i: Star, t: "স্বচ্ছ খরচ", d: "চিকিৎসার আগেই লিখিত খরচ; পরে কোনো সারপ্রাইজ নেই।" },
            ].map((x) => (
              <div key={x.t} style={{ display: "flex", gap: 14, marginTop: 18 }}>
                <span className="ico" style={{ width: 40, height: 40, borderRadius: 12, background: "var(--mint)", display: "grid", placeItems: "center", color: "var(--teal-deep)", flex: "0 0 auto" }}><x.i size={18} /></span>
                <div><strong style={{ fontSize: 15 }}>{x.t}</strong><p style={{ color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8, margin: "4px 0 0" }}>{x.d}</p></div>
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 34, margin: "10px 0 18px" }}>সাধারণ প্রশ্ন।</h2>
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}<span>+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
