import Link from "next/link";
import { services, money } from "@/lib/clinic";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "সেবা ও চিকিৎসা — Smile Care Dental", robots: { index: false, follow: false } };

export default function ServicesPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>প্রতিটি চিকিৎসা, পরিষ্কার ব্যাখ্যা সহ।</h1>
          <p>দাম ও সময় আগেই জানুন। জটিল ক্ষেত্রে ডাক্তার আপনার সাথে বিস্তারিত আলোচনা করবেন — সিদ্ধান্ত চাপিয়ে দেওয়া হয় না।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="cards">
            {services.map((s) => (
              <div className="card" key={s.slug}>
                <div className="ico"><CheckCircle2 size={20} /></div>
                <h3>{s.title}</h3>
                <p style={{ color: "var(--teal)", fontSize: 12, fontWeight: 700, marginTop: 4 }}>{s.bn}</p>
                <p>{s.desc}</p>
                <p className="price-tag">{money(s.price)} <span style={{ color: "var(--ink-soft)", fontWeight: 500 }}>· {s.time}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 style={{ fontSize: 30, marginBottom: 18 }}>চিকিৎসার আগে যা জানা দরকার</h2>
          <table className="table">
            <thead><tr><th>বিষয়</th><th>বিবরণ</th></tr></thead>
            <tbody>
              <tr><td>অ্যানেস্থেসিয়া</td><td>স্থানীয় অ্যানেস্থেসিয়া অন্তর্ভুক্ত; জটিল ক্ষেত্রে অতিরিক্ত খরচ আগে জানানো হয়।</td></tr>
              <tr><td>ফলোআপ</td><td>প্রতিটি চিকিৎসার ৭ দিন পর ফ্রি রিভিউ।</td></tr>
              <tr><td>ওয়ারেন্টি</td><td>ইমপ্ল্যান্ট ও ক্রাউনে ১২ মাসের ওয়ারেন্টি।</td></tr>
              <tr><td>পেমেন্ট</td><td>ক্যাশ, bKash, কার্ড। ৮,০০০ টাকার উপরে ৩ কিস্তি।</td></tr>
            </tbody>
          </table>
          <div style={{ marginTop: 26 }}>
            <Link href="/appointment" className="cta">স্লট বুক করুন</Link>
          </div>
        </div>
      </section>
    </>
  );
}
