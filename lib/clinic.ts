export type Doctor = {
  slug: string; name: string; bn: string; role: string; degree: string;
  chamber: string; days: string; fee: number; photo: string; bio: string;
};

export const clinic = {
  name: "Smile Care Dental",
  nameBn: "স্মাইল কেয়ার ডেন্টাল",
  address: "বাড়ি ২৭, রোড ১১, বনানী, ঢাকা ১২১৩",
  phone: "+880 1794-441264",
  email: "appointment@smilecare.example",
  hours: "শনি–বৃহস্পতি · সকাল ১০টা – রাত ৮টা (শুক্রবার বন্ধ)",
};

export const services = [
  { slug: "checkup", icon: "stethoscope", title: "Dental Check-up", bn: "দাঁত পরীক্ষা", price: 600, time: "২০ মিনিট", desc: "সম্পূর্ণ মৌখিক পরীক্ষা, এক্স-রে প্রয়োজন হলে পরামর্শ, এবং লিখিত চিকিৎসা পরিকল্পনা।" },
  { slug: "scaling", icon: "sparkles", title: "Scaling & Polishing", bn: "স্কেলিং ও পলিশিং", price: 1800, time: "৪৫ মিনিট", desc: "আল্ট্রাসনিক স্কেলার দিয়ে প্লাক ও টার্টার অপসারণ, তারপর পলিশিং — মাড়ির স্বাস্থ্যের জন্য সবচেয়ে জরুরি।" },
  { slug: "filling", icon: "shield", title: "Tooth Filling", bn: "দাঁত তোলা/ফিলিং", price: 2200, time: "৩০–৪০ মিনিট", desc: "কম্পোজিট ফিলিং — দাঁতের প্রাকৃতিক রং মিলিয়ে, ব্যথাহীন অ্যানেস্থেসিয়ার অধীনে।" },
  { slug: "root-canal", icon: "activity", title: "Root Canal (RCT)", bn: "রুট ক্যানেল", price: 8500, time: "২ সেশন", desc: "সংক্রমিত দাঁত বাঁচিয়ে রাখার সেরা উপায়। রোটারি এন্ডোডন্টিক্স, ডিজিটাল এক্স-রে সহ।" },
  { slug: "braces", icon: "align", title: "Braces & Aligners", bn: "ব্রেসেস ও অ্যালাইনার", price: 65000, time: "১২–১৮ মাস", desc: "ধাতব, সিরামিক ও ক্লিয়ার অ্যালাইনার — আপনার জীবনযাত্রা অনুযায়ী পরিকল্পনা।" },
  { slug: "implant", icon: "layers", title: "Dental Implant", bn: "ডেন্টাল ইমপ্ল্যান্ট", price: 45000, time: "২–৩ পর্ব", desc: "হারানো দাঁতের স্থায়ী সমাধান — টাইটানিয়াম ইমপ্ল্যান্ট ও কাস্টম ক্রাউন।" },
  { slug: "kids", icon: "baby", title: "Pediatric Dentistry", bn: "শিশু দন্তচিকিৎসা", price: 800, time: "২৫ মিনিট", desc: "শিশুদের জন্য ভয়মুক্ত পরিবেশ, ফ্লোরাইড থেরাপি ও দুধদাঁতের সমস্যা।" },
  { slug: "whitening", icon: "sun", title: "Teeth Whitening", bn: "দাঁত সাদা করা", price: 6500, time: "৬০ মিনিট", desc: "ইন-চেয়ার ব্লিচিং — এক সেশনে ২–৩ শেড উন্নতি, সংবেদনশীলতার জন্য জেল সহ।" },
  { slug: "extraction", icon: "scissors", title: "Extraction / Surgery", bn: "দাঁত তোলা", price: 2500, time: "৩০ মিনিট", desc: "সাধারণ ও জটিল দাঁত তোলা, উদ্ধৃত দাঁতের সার্জারি — স্টেরাইল প্রোটোকল মেনে।" },
];

export const doctors: Doctor[] = [
  { slug: "rafiqul", name: "Dr. Rafiqul Islam", bn: "ডা. রফিকুল ইসলাম", role: "Chief Dental Surgeon", degree: "BDS, DDS (Oral Surgery) · ১৮ বছর অভিজ্ঞতা", chamber: "শনি–বৃহস্পতি, সকাল ১০টা – দুপুর ২টা", days: "শনি, সোম, বুধ", fee: 1200, photo: "/images/doctor-1.webp", bio: "জটিল সার্জারি ও ইমপ্ল্যান্টে বিশেষজ্ঞ। ঢাকা ডেন্টাল কলেজের প্রাক্তন শিক্ষক, ১২,০০০+ রোগীর চিকিৎসা অভিজ্ঞতা।" },
  { slug: "nusrat", name: "Dr. Nusrat Jahan", bn: "ডা. নুসরাত জাহান", role: "Orthodontist", degree: "BDS, MS (Orthodontics) · ১১ বছর অভিজ্ঞতা", chamber: "রবি–বৃহস্পতি, বিকেল ৪টা – রাত ৮টা", days: "রবি, মঙ্গল, বৃহস্পতি", fee: 1000, photo: "/images/doctor-2.webp", bio: "ব্রেসেস ও ক্লিয়ার অ্যালাইনার বিশেষজ্ঞ, শিশু ও কিশোর রোগীদের সাথে কাজ করতে পছন্দ করেন।" },
  { slug: "tanvir", name: "Dr. Tanvir Ahmed", bn: "ডা. তানভীর আহমেদ", role: "Endodontist", degree: "BDS, FCPS (Endodontics) · ৯ বছর অভিজ্ঞতা", chamber: "শনি, সোম, বুধ, শুক্রবার (সকাল)", days: "শনি, সোম, বুধ", fee: 1000, photo: "/images/doctor-3.webp", bio: "রুট ক্যানেল ও মাইক্রো-এন্ডোডন্টিক্সে দক্ষ। ব্যথাহীন চিকিৎসাকে অগ্রাধিকার দেন।" },
  { slug: "sadia", name: "Dr. Sadia Rahman", bn: "ডা. সাদিয়া রহমান", role: "Pediatric Dentist", degree: "BDS, MPH · ৭ বছর অভিজ্ঞতা", chamber: "রবি–বৃহস্পতি, সকাল ১০টা – দুপুর ১টা", days: "রবি, মঙ্গল, বৃহস্পতি", fee: 800, photo: "/images/doctor-4.webp", bio: "শিশুদের সাথে ধৈর্য নিয়ে কাজ করেন — প্রথম ভিজিটেই ভয় কাটানোর চেষ্টা।" },
];

export const pricing = [
  { name: "Consultation", bn: "প্রাথমিক পরামর্শ", price: "৳ ৬০০", includes: ["মৌখিক পরীক্ষা", "লিখিত পরিকল্পনা", "এক্স-রে প্রয়োজন হলে পরামর্শ"] },
  { name: "Core Treatment", bn: "সাধারণ চিকিৎসা", price: "৳ ১,৮০০ – ৮,৫০০", includes: ["স্কেলিং / ফিলিং / RCT", "স্থানীয় অ্যানেস্থেসিয়া", "৭ দিনের ফলোআপ"], featured: true },
  { name: "Smile Makeover", bn: "স্মাইল মেকওভার", price: "৳ ৪৫,০০০+", includes: ["ইমপ্ল্যান্ট / ভিনিয়ার", "ডিজিটাল স্মাইল ডিজাইন", "১২ মাসের ওয়ারেন্টি"] },
];

export const faqs = [
  { q: "প্রথম ভিজিটে কী কী নিয়ে আসতে হবে?", a: "পুরনো এক্স-রে বা রিপোর্ট থাকলে আনুন। না থাকলে আমাদের ডিজিটাল এক্স-রে সুবিধা আছে। সাথে একটি পরিচয়পত্র ও আপনার ওষুধের তালিকা।" },
  { q: "অ্যাপয়েন্টমেন্ট ছাড়া এলে কি দেখা হবে?", a: "সিরিয়াল ভিত্তিতে জায়গা থাকলে দেখা হয়, তবে অপেক্ষা করতে হতে পারে। অনলাইনে স্লট নিলে ১০ মিনিটের মধ্যে ডাকা হয়।" },
  { q: "চিকিৎসার খরচ কীভাবে জানব?", a: "প্রথম পরীক্ষার পরেই লিখিত খরচের তালিকা দেওয়া হয় — কোনো লুকানো চার্জ নেই। প্রয়োজন হলে ২–৩ কিস্তিতে ভাগ করা যায়।" },
  { q: "বাচ্চাদের জন্য কি আলাদা ব্যবস্থা আছে?", a: "হ্যাঁ, শিশুদের জন্য আলাদা চেম্বার ও ডা. সাদিয়া রহমানের তত্ত্বাবধানে pediatric slot আছে।" },
];

export const money = (n: number) => "৳ " + n.toLocaleString("en-IN");
