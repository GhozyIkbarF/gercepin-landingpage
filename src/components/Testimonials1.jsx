import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rina Maharani",
    role: "Mahasiswa",
    avatar: "R",
    text: "Gercepin sangat membantu! Saya menemukan tutor untuk tugas akhir saya dengan cepat dan hasilnya luar biasa. Sangat direkomendasikan!",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Pemilik UMKM",
    avatar: "B",
    text: "Platform yang luar biasa! Saya menggunakan jasa desain grafis untuk branding toko saya dan hasilnya sangat memuaskan. Harga juga terjangkau.",
    rating: 5,
  },
  {
    name: "Siti Nurhaliza",
    role: "Mitra Gercepin",
    avatar: "S",
    text: "Sebagai mitra Gercepin memberi saya akses ke banyak klien baru. Proses kerja yang transparan dan pembayaran tepat waktu!",
    rating: 5,
  },
  {
    name: "Ahmad Fauzi",
    role: "Karyawan Swasta",
    avatar: "A",
    text: "Butuh perbaikan AC mendesak dan langsung menemukan mitra di Gercepin. Respons cepat, harga jelas, dan pekerjaan rapi. Puas banget!",
    rating: 4,
  },
];

export default function Testimonials1() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Apa Kata{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              Mereka?
            </span>
          </h2>
          <p className="mt-3 text-primary/50 text-base max-w-xl mx-auto">
            Pengalaman nyata dari pengguna Gercepin di seluruh Indonesia
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-lavender-pale to-white rounded-3xl border border-lavender/50 p-8 sm:p-10 shadow-lg shadow-primary/5 animate-fadeIn">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < t.rating
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-lavender"
                  }
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-lg text-primary/70 leading-relaxed mb-6 italic">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-primary-light flex items-center justify-center text-white font-bold text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-primary text-sm">{t.name}</p>
                <p className="text-xs text-primary/40">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-lavender hover:border-accent/40 hover:bg-lavender-light transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-primary/60" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    i === current
                      ? "bg-accent w-6"
                      : "bg-lavender hover:bg-accent-lighter"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-lavender hover:border-accent/40 hover:bg-lavender-light transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="text-primary/60" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
