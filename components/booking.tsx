"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { doctors, money } from "@/lib/clinic";

const schema = z.object({
  name: z.string().min(2, "নাম লিখুন"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "সঠিক ১১-ডিজিট মোবাইল"),
});

const SLOTS = ["১০:০০", "১০:৩০", "১১:০০", "১১:৩০", "১২:০০", "৪:০০", "৪:৩০", "৫:০০", "৬:০০"];
const TAKEN = new Set(["১১:০০", "৪:৩০"]);

export function Booking({ compact = false }: { compact?: boolean }) {
  const days = useMemo(() => {
    const out: { label: string; date: string; dow: string }[] = [];
    const bn = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
    for (let i = 0; i < 7; i++) {
      const d = new Date(Date.now() + i * 86400000);
      out.push({ label: bn[d.getDay()], date: String(d.getDate()).padStart(2, "0"), dow: d.toDateString() });
    }
    return out;
  }, []);

  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [doc, setDoc] = useState(doctors[0].slug);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ok, setOk] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ name: fd.get("name"), phone: fd.get("phone") });
    if (!slot) { setErrors({ slot: "একটি সময় বেছে নিন" }); return; }
    if (!parsed.success) {
      const m: Record<string, string> = {};
      for (const i of parsed.error.issues) m[String(i.path[0])] = i.message;
      setErrors(m); return;
    }
    setErrors({});
    setOk(`SC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
  }

  const selectedDoctor = doctors.find((d) => d.slug === doc)!;

  if (ok) {
    return (
      <div className="booking-card" style={{ textAlign: "center" }}>
        <p className="eyebrow">Confirmed</p>
        <h3 style={{ marginTop: 8 }}>অ্যাপয়েন্টমেন্ট নিশ্চিত</h3>
        <p>{days[day].label} {days[day].date} · {slot} · {selectedDoctor.name}</p>
        <p style={{ fontWeight: 700, color: "var(--teal-deep)" }}>রেফারেন্স: {ok}</p>
        <p style={{ fontSize: 12 }}>এটি একটি ডেমো — প্রকৃত SMS পাঠানো হয়নি। ক্লিনিকে পৌঁছানোর ১০ মিনিট আগে আসুন।</p>
        <button className="cta" style={{ marginTop: 8 }} onClick={() => { setOk(null); setSlot(null); }}>আরেকটি বুকিং</button>
      </div>
    );
  }

  return (
    <form className="booking-card" onSubmit={submit}>
      <h3>Book an appointment</h3>
      <p>স্লট বেছে নিন — কনফার্মেশন সাথে সাথে।</p>

      <div className="date-row">
        {days.map((d, i) => (
          <button type="button" key={d.dow} className={`date-chip ${day === i ? "on" : ""}`} onClick={() => { setDay(i); setSlot(null); }}>
            {d.label}<b>{d.date}</b>
          </button>
        ))}
      </div>

      <div className="slot-grid">
        {SLOTS.map((s) => (
          <button type="button" key={s} className={`slot ${slot === s ? "on" : ""}`} disabled={TAKEN.has(s)} onClick={() => setSlot(s)}>{s}</button>
        ))}
      </div>
      {errors.slot && <p className="err" style={{ marginTop: 8 }}>{errors.slot}</p>}

      <div style={{ marginTop: 16 }}>
        <label>Doctor</label>
        <select className="field" value={doc} onChange={(e) => setDoc(e.target.value)}>
          {doctors.map((d) => <option key={d.slug} value={d.slug}>{d.name} — {d.role} ({money(d.fee)})</option>)}
        </select>

        {!compact && (
          <>
            <label>Name</label>
            <input className="field" name="name" placeholder="আপনার নাম" />
            {errors.name && <p className="err">{errors.name}</p>}
            <label>Mobile</label>
            <input className="field" name="phone" placeholder="01XXXXXXXXX" inputMode="numeric" />
            {errors.phone && <p className="err">{errors.phone}</p>}
          </>
        )}
        {compact && (
          <div className="date-row" style={{ gap: 8 }}>
            <input className="field" name="name" placeholder="আপনার নাম" style={{ marginBottom: 0 }} />
            <input className="field" name="phone" placeholder="01XXXXXXXXX" inputMode="numeric" style={{ marginBottom: 0 }} />
          </div>
        )}
      </div>

      <button className="cta" style={{ width: "100%", justifyContent: "center", marginTop: 14 }} type="submit">
        Confirm · {slot ? `${days[day].label} ${days[day].date}, ${slot}` : "সময় বেছে নিন"}
      </button>
      <p style={{ fontSize: 11, textAlign: "center" }}>কোনো অগ্রিম পেমেন্ট লাগবে না · বাতিল করতে ২ ঘণ্টা আগে জানান</p>
    </form>
  );
}
