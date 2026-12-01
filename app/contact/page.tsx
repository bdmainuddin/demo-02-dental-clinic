"use client";

import { useState } from "react";
import { z } from "zod";
import { clinic } from "@/lib/clinic";

const schema = z.object({
  name: z.string().min(2, "নাম লিখুন"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর"),
  topic: z.string().min(2, "বিষয় বেছে নিন"),
  message: z.string().min(10, "কমপক্ষে ১০ অক্ষর লিখুন"),
});

export default function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ name: fd.get("name"), phone: fd.get("phone"), topic: fd.get("topic"), message: fd.get("message") });
    if (!parsed.success) {
      const m: Record<string, string> = {};
      for (const i of parsed.error.issues) m[String(i.path[0])] = i.message;
      setErrors(m); return;
    }
    setErrors({}); setSent(true);
  }

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>প্রশ্ন থাকলে জানান।</h1>
          <p>অ্যাপয়েন্টমেন্ট, খরচ বা চিকিৎসা — যেকোনো বিষয়ে লিখতে পারেন। কর্মদিবসে ৪ ঘণ্টার মধ্যে উত্তর দেওয়া হয়।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: ".9fr 1.1fr", gap: 40, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 26, marginBottom: 14 }}>ক্লিনিক</h2>
            <div className="card" style={{ marginBottom: 12 }}><strong>ঠিকানা</strong><p style={{ color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8 }}>{clinic.address}</p></div>
            <div className="card" style={{ marginBottom: 12 }}><strong>সময়</strong><p style={{ color: "var(--ink-soft)", fontSize: 13.5 }}>{clinic.hours}</p></div>
            <div className="card" style={{ marginBottom: 12 }}><strong>ফোন / WhatsApp</strong><p style={{ color: "var(--ink-soft)", fontSize: 13.5 }}><a href="tel:+8801794441264">{clinic.phone}</a> · <a href="https://wa.me/8801794441264">WhatsApp</a></p></div>
            <div className="card"><strong>ইমেইল</strong><p style={{ color: "var(--ink-soft)", fontSize: 13.5 }}>{clinic.email}</p></div>
            <div style={{ marginTop: 18, borderRadius: 16, overflow: "hidden", border: "1px solid var(--line)" }}>
              <iframe
                title="Clinic location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.39%2C23.77%2C90.42%2C23.80&layer=mapnik&marker=23.7865%2C90.4043"
                style={{ width: "100%", height: 240, border: 0 }}
                loading="lazy"
              />
            </div>
          </div>

          {sent ? (
            <div className="booking-card" style={{ textAlign: "center" }}>
              <h3>বার্তা পেয়েছি</h3>
              <p>ধন্যবাদ — আমরা কর্মদিবসে ৪ ঘণ্টার মধ্যে উত্তর দিই। এটি একটি ডেমো ফর্ম, প্রকৃতভাবে পাঠানো হয়নি।</p>
              <button className="cta" onClick={() => setSent(false)}>আরেকটি বার্তা</button>
            </div>
          ) : (
            <form onSubmit={submit} className="booking-card">
              <h3>Send a message</h3>
              <p>ফর্মটি পূরণ করুন — আমরা ফোনে যোগাযোগ করব।</p>
              <label>Name</label>
              <input className="field" name="name" placeholder="আপনার নাম" />
              {errors.name && <p className="err">{errors.name}</p>}
              <label>Mobile</label>
              <input className="field" name="phone" placeholder="01XXXXXXXXX" inputMode="numeric" />
              {errors.phone && <p className="err">{errors.phone}</p>}
              <label>Topic</label>
              <select className="field" name="topic" defaultValue="">
                <option value="" disabled>বেছে নিন</option>
                <option>অ্যাপয়েন্টমেন্ট</option>
                <option>চিকিৎসার খরচ</option>
                <option>ব্রেসেস / অ্যালাইনার</option>
                <option>শিশুদের চিকিৎসা</option>
                <option>অন্য কিছু</option>
              </select>
              {errors.topic && <p className="err">{errors.topic}</p>}
              <label>Message</label>
              <textarea className="field" name="message" rows={5} placeholder="সংক্ষেপে লিখুন…" />
              {errors.message && <p className="err">{errors.message}</p>}
              <button type="submit" className="cta" style={{ width: "100%", justifyContent: "center" }}>Send</button>
              <p style={{ fontSize: 11, textAlign: "center", marginTop: 10 }}>আপনার তথ্য শুধু অ্যাপয়েন্টমেন্টের জন্য ব্যবহৃত হয়।</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
