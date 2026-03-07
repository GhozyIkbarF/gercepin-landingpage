import {
  Sparkles,
  ArrowRight,
  Search,
  FileText,
  DollarSign,
  Award,
  Users,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: FileText,
    title: "Buat Profil",
    desc: "Daftarkan keahlianmu dan buat profil menarik untuk menarik klien.",
  },
  {
    icon: Search,
    title: "Terima Pesanan",
    desc: "Klien menemukan profilmu dan mengirimkan permintaan layanan.",
  },
  {
    icon: DollarSign,
    title: "Kerjakan & Bayar",
    desc: "Selesaikan pekerjaan dan terima pembayaran dengan aman.",
  },
  {
    icon: Award,
    title: "Raih Reputasi",
    desc: "Dapatkan ulasan positif dan tingkatkan reputasimu.",
  },
];

const categories = [
  { icon: "💻", name: "Teknologi", count: "120+ Gig" },
  { icon: "🎨", name: "Desain", count: "85+ Gig" },
  { icon: "📝", name: "Penulisan", count: "60+ Gig" },
  { icon: "📈", name: "Marketing", count: "45+ Gig" },
  { icon: "🎵", name: "Musik & Audio", count: "30+ Gig" },
  { icon: "📸", name: "Fotografi", count: "50+ Gig" },
];

const stats = [
  { icon: Users, value: "10,000+", label: "Mitra Aktif" },
  { icon: TrendingUp, value: "50,000+", label: "Proyek Selesai" },
  { icon: Award, value: "4.9/5", label: "Rating Rata-rata" },
];

export default function Marketplace() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden bg-gradient-to-b from-lavender-pale to-white">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-lavender/40 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-light border border-lavender rounded-full text-xs font-medium text-primary-light">
                <Sparkles size={14} className="text-accent" />
                Marketplace Freelancer
              </div> */}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-primary">
                Apapun Keahlianmu,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                  Jadikan Penghasilanmu
                </span>
              </h1>

              <p className="text-lg text-primary/60 max-w-lg leading-relaxed">
                {/* Bergabunglah sebagai mitra freelancer di Gercepin. Tawarkan
                keahlianmu, atur hargamu sendiri, dan mulai menghasilkan. Tanpa
                ribet, tanpa batas, langsung
                berkarya dan berpenghasilan. */}
                Jago bersih-bersih sampai rumah kinclong abis? Pinter ngebengkel motor yang rewel? 
                Ngerti banget cara rawat orang sakit di rumah? atau cuma tahu jalan tikus di kotamu? 
                Semua keahlian itu bisa jadi uang di sini. Tunjukkan apa yang kamu bisa, dan dapatkan bayarannya.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="#"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-accent to-primary-light rounded-full shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Gabung Sekarang
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl shadow-primary/10 p-6 border border-lavender/50">
                  <div className="w-full h-56 bg-gradient-to-br from-lavender-light to-lavender rounded-2xl flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-primary-light rounded-2xl flex items-center justify-center">
                        <Users className="text-white" size={28} />
                      </div>
                      <p className="text-sm font-medium text-primary/60">
                        Jadi Mitra Gercepin
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-lavender/60 rounded-full w-3/4" />
                    <div className="h-3 bg-lavender/40 rounded-full w-1/2" />
                  </div>
                </div>

                <div
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg shadow-primary/10 p-3 border border-lavender/50 animate-float"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 text-xs font-bold">
                        💰
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-primary">
                        Rp 5jt+
                      </p>
                      <p className="text-[10px] text-primary/40">
                        /bulan rata-rata
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              Step{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                Pendaftaran
              </span>
            </h2>
            <p className="mt-3 text-primary/50 text-base max-w-xl mx-auto">
              Ikuti langkah mudah berikut untuk memulai perjalananmu sebagai
              mitra Gercepin
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent/10 to-lavender flex items-center justify-center mb-4 group-hover:from-accent group-hover:to-primary-light transition-all duration-300">
                  <step.icon
                    size={26}
                    className="text-accent group-hover:text-white transition-colors"
                  />
                </div>
                <h3 className="text-base font-semibold text-primary mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-primary/50 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-lavender-pale">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              Kategori{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                Populer
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-lavender/50 hover:shadow-lg hover:border-accent/20 transition-all duration-300 hover:-translate-y-1 flex items-center gap-4 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-lavender-light flex items-center justify-center text-2xl shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{cat.name}</h3>
                  <p className="text-sm text-primary/40">{cat.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-primary via-primary-light to-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-2">
                <stat.icon size={28} className="text-accent-lighter mx-auto" />
                <p className="text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
