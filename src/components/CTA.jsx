import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-dark-purple via-primary to-primary-light relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Apa Pun Kebutuhanmu,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-accent-lighter">
            Kami Siap Bantu
          </span>
        </h2>
        <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
          Butuh layanan cepat? Ayo mulai cari solusi terbaik untuk kebutuhanmu
          sekarang juga. Gratis daftar, tanpa ribet!
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-primary bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Coba Sekarang
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border-2 border-white/20 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            <MessageCircle size={16} />
            Hubungi Kami
          </a>
        </div>
      </div>
    </section>
  );
}
