import { useState } from "react";
import {
  Briefcase,
  Wrench,
  Heart,
  BookOpen,
  Code,
  Palette,
  ArrowRight,
} from "lucide-react";

const categories = [
  "Semua",
  "Kesehatan",
  "Jasa",
  "Perbaikan",
  "Teknologi",
  "Desain",
  "Edukasi",
];

const services = [
  {
    icon: Heart,
    title: "Konsultasi Kesehatan",
    desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu kebutuhan kesehatan Anda.",
    category: "Kesehatan",
    price: "Rp 25.000",
    rating: 4.8,
  },
  {
    icon: Wrench,
    title: "Jasa Perbaikan Rumah",
    desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu perbaikan rumah Anda.",
    category: "Perbaikan",
    price: "Rp 50.000",
    rating: 4.7,
  },
  {
    icon: Code,
    title: "Pembuatan Website",
    desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu pembuatan website Anda.",
    category: "Teknologi",
    price: "Rp 150.000",
    rating: 4.9,
  },
  {
    icon: Palette,
    title: "Desain Grafis",
    desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu kebutuhan desain Anda.",
    category: "Desain",
    price: "Rp 75.000",
    rating: 4.8,
  },
  {
    icon: Briefcase,
    title: "Jasa Profesional",
    desc: "Mitra terverifikasi, harga terjangkau, konsultasi bisnis dan manajemen profesional.",
    category: "Jasa",
    price: "Rp 100.000",
    rating: 4.6,
  },
  {
    icon: BookOpen,
    title: "Tutor & Kursus",
    desc: "Mitra terverifikasi, harga terjangkau, bimbingan belajar untuk semua jenjang.",
    category: "Edukasi",
    price: "Rp 35.000",
    rating: 4.9,
  },
];

export default function Services() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua"
      ? services
      : services.filter((s) => s.category === active);

  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Temukan Layanan yang Anda{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              Butuhkan
            </span>
          </h2>
          <p className="mt-3 text-primary/50 text-base max-w-xl mx-auto">
            Pilih dari berbagai kategori layanan yang tersedia di Gercepin
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300 cursor-pointer ${
                active === cat
                  ? "bg-gradient-to-r from-accent to-primary-light text-white border-transparent shadow-md shadow-accent/20"
                  : "bg-white text-primary/60 border-lavender hover:border-accent/40 hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl border border-lavender/60 p-6 hover:shadow-xl hover:shadow-accent/5 hover:border-accent/20 transition-all duration-300 hover:-translate-y-1 animate-fadeIn"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lavender-light to-lavender flex items-center justify-center mb-4 group-hover:from-accent/10 group-hover:to-accent/20 transition-colors">
                <service.icon
                  size={22}
                  className="text-accent"
                />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-1">
                {service.title}
              </h3>
              <p className="text-sm text-primary/50 leading-relaxed mb-4">
                {service.desc}
              </p>
              {/* <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-primary/40">Mulai dari</p>
                  <p className="text-sm font-bold text-accent">
                    {service.price}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-xs">★</span>
                  <span className="text-xs font-medium text-primary/60">
                    {service.rating}
                  </span>
                </div>
              </div> */}
            </div>
          ))}
        </div>

        {/* Show More */}
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary-light transition-colors cursor-pointer">
            Telusuri semua layanan
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
