import { Booking } from "@/components/booking";
import { clinic, doctors, money } from "@/lib/clinic";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";

export const metadata = { title: "অ্যাপয়েন্টমেন্ট বুকিং — Smile Care Dental", robots: { index: false, follow: false } };

export default function AppointmentPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Appointment</p>
          <h1>স্লট নিন — অপেক্ষা নয়।</h1>
          <p>অনলাইনে সময় বেছে নিন, কনফার্মেশন সাথে সাথে। অগ্রিম কোনো টাকা লাগবে না; ক্লিনিকে এসে পরিশোধ করবেন।</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr .85fr", gap: 40, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 28, marginBottom: 8 }}>এক স্লট, একটি নির্দিষ্ট সময়</h2>
            <p style={{ color: "var(--ink-soft)", fontSize: 14, lineHeight: 1.9, marginBottom: 22 }}>
              প্রতিটি রোগীর জন্য আমরা নির্দিষ্ট সময় রাখি — তাই সাধারণত ১০ মিনিটের বেশি অপেক্ষা করতে হয় না। স্লট নেওয়ার পর ফোন করে নিশ্চিত করা হয়, এবং আগের দিন একটি রিমাইন্ডার SMS যায়।
            </p>
            <div style={{ display: "grid", gap: 14 }}>
              <div className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}><Clock size={20} style={{ color: "var(--teal)" }} /><div><strong>চেম্বারের সময়</strong><p style={{ color: "var(--ink-soft)", fontSize: 13 }}>{clinic.hours}</p></div></div>
              <div className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}><MapPin size={20} style={{ color: "var(--teal)" }} /><div><strong>ঠিকানা</strong><p style={{ color: "var(--ink-soft)", fontSize: 13 }}>{clinic.address}</p></div></div>
              <div className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}><Phone size={20} style={{ color: "var(--teal)" }} /><div><strong>ফোনে বুকিং</strong><p style={{ color: "var(--ink-soft)", fontSize: 13 }}>{clinic.phone}</p></div></div>
              <div className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}><ShieldCheck size={20} style={{ color: "var(--teal)" }} /><div><strong>বাতিলকরণ</strong><p style={{ color: "var(--ink-soft)", fontSize: 13 }}>২ ঘণ্টা আগে জানালে কোনো চার্জ নেই।</p></div></div>
            </div>
            <h3 style={{ fontSize: 19, margin: "26px 0 10px" }}>ভিজিট ফি</h3>
            <table className="table">
              <thead><tr><th>ডাক্তার</th><th>বিশেষত্ব</th><th>ফি</th></tr></thead>
              <tbody>
                {doctors.map((d) => (<tr key={d.slug}><td>{d.name}</td><td>{d.role}</td><td>{money(d.fee)}</td></tr>))}
              </tbody>
            </table>
          </div>
          <Booking />
        </div>
      </section>
    </>
  );
}
