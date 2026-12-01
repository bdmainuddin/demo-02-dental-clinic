import Link from "next/link";
import { pricing, services, money, faqs } from "@/lib/clinic";
import { Check } from "lucide-react";

export const metadata = { title: "মূল্য তালিকা — Smile Care Dental", robots: { index: false, follow: false } };

export default function PricingPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Pricing</p>
          <h1>স্বচ্ছ মূল্য, আগেই জানা।</h1>
          <p>নিচের দামগুলো সাধারণ ক্ষেত্রে প্রযোজ্য। জটিলতার ভিত্তিতে পরিবর্তন হলে চিকিৎসার আগেই লিখিতভাবে জানানো হয়।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="cards">
            {pricing.map((p) => (
              <div key={p.name} className="card" style={p.featured ? { borderColor: "var(--teal)", boxShadow: "0 18px 40px -26px rgba(14,124,107,.55)" } : undefined}>
                {p.featured && <span className="pill" style={{ marginBottom: 12 }}>সবচেয়ে জনপ্রিয়</span>}
                <h3>{p.name}</h3>
                <p style={{ color: "var(--teal)", fontSize: 12, fontWeight: 700 }}>{p.bn}</p>
                <p style={{ fontSize: 26, fontWeight: 700, margin: "10px 0" }}>{p.price}</p>
                <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
                  {p.includes.map((i) => (
                    <div key={i} style={{ display: "flex", gap: 8, fontSize: 13.5, color: "var(--ink-soft)" }}>
                      <Check size={16} style={{ color: "var(--teal)", flex: "0 0 auto", marginTop: 2 }} />{i}
                    </div>
                  ))}
                </div>
                <Link href="/appointment" className="cta" style={{ width: "100%", justifyContent: "center", marginTop: 18 }}>বুক করুন</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>সেবা অনুযায়ী দাম</h2>
          <table className="table">
            <thead><tr><th>চিকিৎসা</th><th>সময়</th><th>মূল্য</th></tr></thead>
            <tbody>
              {services.map((s) => (<tr key={s.slug}><td>{s.title} <span style={{ color: "var(--ink-soft)" }}>· {s.bn}</span></td><td>{s.time}</td><td>{money(s.price)}</td></tr>))}
            </tbody>
          </table>
          <p style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 14 }}>* দাম ভ্যাটসহ। এক্স-রে ও ল্যাব টেস্ট আলাদা, প্রয়োজন হলে জানানো হয়।</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 style={{ fontSize: 28, marginBottom: 10 }}>খরচ নিয়ে প্রশ্ন</h2>
          {faqs.slice(1, 4).map((f) => (
            <details className="faq-item" key={f.q}><summary>{f.q}<span>+</span></summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>
    </>
  );
}
