import Image from "next/image";
import Link from "next/link";
import { clinic } from "@/lib/clinic";

export const metadata = { title: "আমাদের সম্পর্কে — Smile Care Dental", robots: { index: false, follow: false } };

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">About us</p>
          <h1>২০১২ সাল থেকে বনানীর পাশে।</h1>
          <p>শুরু হয়েছিল দুইটি চেয়ার, একজন ডাক্তার আর একটি সহকারী নিয়ে। আজ ছয়জন বিশেষজ্ঞ, ডিজিটাল এক্স-রে এবং দিনে ৪০ জন রোগী — কিন্তু নীতি একই।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: 32, marginBottom: 14 }}>আমরা কী বিশ্বাস করি</h2>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.95, fontSize: 14.5 }}>
              দাঁতের চিকিৎসায় ভয় সবচেয়ে বড় বাধা। সেই ভয় দূর করার একটাই উপায় — সময় নিয়ে কথা বলা। তাই আমাদের প্রতিটি অ্যাপয়েন্টমেন্ট ২০ মিনিটের, যেখানে প্রথম ৫ মিনিট শুধু শোনা হয়।
            </p>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.95, fontSize: 14.5, marginTop: 14 }}>
              দ্বিতীয় বিশ্বাস: স্বচ্ছতা। চিকিৎসার আগে খরচ, সময় এবং বিকল্প — তিনটিই লিখিতভাবে দেওয়া হয়। কোন রোগী যেন কখনো "জানি না কত লাগবে" বলে বেরিয়ে না যান।
            </p>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.95, fontSize: 14.5, marginTop: 14 }}>
              তৃতীয়: সংক্রমণ নিয়ন্ত্রণ। প্রতিটি যন্ত্র অটোক্লেভে স্টেরিলাইজ হয়, প্রতিটি রোগীর জন্য আলাদা কিট ব্যবহার করা হয়। এটি ব্যয়বহুল, কিন্তু আলোচনার বিষয় নয়।
            </p>
          </div>
          <Image src="/images/clinic-1.webp" alt="Smile Care clinic interior" width={640} height={760} style={{ borderRadius: 22, objectFit: "cover", width: "100%", height: "auto" }} />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 style={{ fontSize: 30, marginBottom: 18 }}>সময়ের ধারা</h2>
          <div className="steps">
            {[
              { y: "২০১২", t: "প্রথম চেম্বার", d: "বনানীতে দুই চেয়ারের ছোট ক্লিনিক।" },
              { y: "২০১৬", t: "ডিজিটাল এক্স-রে", d: "রোগীর সময় বাঁচাতে ডিজিটাল ইমেজিং চালু।" },
              { y: "২০১৯", t: "বিশেষজ্ঞ টিম", d: "অর্থোডন্টিক্স ও এন্ডোডন্টিক্স বিভাগ যুক্ত।" },
              { y: "২০২৪", t: "১২,০০০+ রোগী", d: "তিনটি চেয়ার, ছয়জন ডাক্তার, একই যত্ন।" },
            ].map((s) => (<div className="step" key={s.y}><p style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "#bcded6" }}>{s.y}</p><h4>{s.t}</h4><p>{s.d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="banner">
            <div>
              <h2>একবার এসে দেখুন।</h2>
              <p>{clinic.address} · {clinic.hours}</p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}><Link href="/contact" className="cta" style={{ background: "#8fd0c2", color: "#0c2b26" }}>যোগাযোগ</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
