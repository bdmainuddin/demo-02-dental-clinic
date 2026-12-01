import Image from "next/image";
import Link from "next/link";
import { doctors, money } from "@/lib/clinic";

export const metadata = { title: "আমাদের ডাক্তারগণ — Smile Care Dental", robots: { index: false, follow: false } };

export default function DoctorsPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Doctors</p>
          <h1>যাঁরা আপনার দাঁতের যত্ন নেবেন।</h1>
          <p>ছয়জন বিশেষজ্ঞ, প্রত্যেকে নিজের ক্ষেত্রে প্রশিক্ষিত। চেম্বারের সময় দেখে সরাসরি স্লট বুক করতে পারেন।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 18 }}>
          {doctors.map((d) => (
            <article key={d.slug} className="card" style={{ display: "grid", gridTemplateColumns: "130px 1fr auto", gap: 22, alignItems: "center" }}>
              <Image src={d.photo} alt={d.name} width={130} height={130} style={{ borderRadius: 16, objectFit: "cover" }} />
              <div>
                <h3 style={{ fontSize: 21 }}>{d.name}</h3>
                <p style={{ color: "var(--teal)", fontSize: 12.5, fontWeight: 700, marginTop: 3 }}>{d.role} · {d.bn}</p>
                <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginTop: 8, lineHeight: 1.8 }}>{d.bio}</p>
                <p style={{ color: "var(--ink-soft)", fontSize: 12.5, marginTop: 8 }}>{d.degree}</p>
                <p style={{ color: "var(--ink-soft)", fontSize: 12.5, marginTop: 4 }}>চেম্বার: {d.chamber}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 12, color: "var(--ink-soft)" }}>ভিজিট ফি</p>
                <p style={{ fontSize: 20, fontWeight: 700, color: "var(--teal-deep)" }}>{money(d.fee)}</p>
                <Link href="/appointment" className="cta" style={{ marginTop: 12 }}>স্লট নিন</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="banner">
            <div>
              <h2>কোন ডাক্তার আপনার জন্য?</h2>
              <p>নিশ্চিত না হলে প্রথমে জেনারেল চেক-আপ নিন — ডাক্তার প্রয়োজন অনুযায়ী সঠিক বিশেষজ্ঞের কাছে পাঠাবেন।</p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Link href="/appointment" className="cta" style={{ background: "#8fd0c2", color: "#0c2b26" }}>চেক-আপ বুক করুন</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
