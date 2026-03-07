import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative pt-28 lg:pt-52 pb-22 overflow-hidden bg-gradient-to-b from-lavender-pale to-white">
      {/* Decorative Blobs */}
      <div className="hidden lg:flex absolute top-40 left-96 w-24 h-24 bg-accent/10 rounded-full border-lavender/50 animate-float" />
      <div className="hidden lg:flex absolute top-40 right-28 w-24 h-24 bg-accent/10 rounded-full border-lavender/50 animate-float" />
      <div className="hidden lg:flex absolute top-1/2 right-4/6 w-24 h-24 bg-accent/10 rounded-full border-lavender/50 animate-float" />
      <div className="hidden lg:flex absolute top-2/5 left-4/6 w-24 h-24 bg-accent/10 rounded-full border-lavender/50 animate-float" />
      <div className="hidden lg:flex absolute bottom-10 right-96 w-24 h-24 bg-lavender/40 rounded-full animate-float" />
      <div className="hidden lg:flex absolute bottom-10 left-34 w-24 h-24 bg-lavender/40 rounded-full animate-float" />

      <div className="relative flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        {/* <div className="grid lg:grid-cols-2 gap-12 items-center"> */}
        <div className="w-full flex justify-center items-center">
          {/* Left Content */}
          <div className="max-w-3xl flex flex-col justify-center items-center text-center space-y-6 animate-fadeIn">
            {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-light border border-lavender rounded-full text-xs font-medium text-primary-light">
              <Sparkles size={14} className="text-accent" />
              Platform Layanan #1 di Indonesia
            </div> */}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-primary">
              Solusi Praktis untuk{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                Kebutuhan Sehari-hari
              </span>{" "}
              Anda
            </h1>

            <p className="w-full text-center text-lg text-primary/60 max-w-lg leading-relaxed">
              {/* Mau nyari freelancer terampil, contekan ide, atau layanan
              profesional? Gercepin hadir untuk membantu Anda menemukan solusi
              cepat dan terpercaya. */}
              Mitra terverifikasi, harga transparan, dan bisa atur jadwal sesuai kebutuhan Anda.
            </p>

            <div className="flex flex-col justify-center flex-wrap gap-4 pt-2">
              <a
               href="#layanan"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-accent to-primary-light rounded-full shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Unduh Sekarang
              </a>
              <Link
                 to="/join-mitra"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-primary border-2 border-lavender rounded-full hover:border-accent/40 hover:bg-lavender-light transition-all duration-300"
              >
                Daftar Mitra
                 <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            {/* <p className="text-xs text-primary/40 pt-1">
              Mulai dari Rp 10.000 · Tanpa biaya pendaftaran
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
}

// {/* Right Illustration */}
//           <div className="relative flex justify-center lg:justify-end">
//             <div className="relative w-full max-w-md">
//               {/* Main Card */}
//               <div className="relative bg-white rounded-3xl shadow-2xl shadow-primary/10 p-6 border border-lavender/50">
//                 <div className="w-full h-56 bg-gradient-to-br from-lavender-light to-lavender rounded-2xl flex items-center justify-center">
//                   <div className="text-center space-y-3">
//                     <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-primary-light rounded-2xl flex items-center justify-center">
//                       <Sparkles className="text-white" size={28} />
//                     </div>
//                     <p className="text-sm font-medium text-primary/60">
//                       1000+ Layanan Tersedia
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-4 space-y-2">
//                   <div className="h-3 bg-lavender/60 rounded-full w-3/4" />
//                   <div className="h-3 bg-lavender/40 rounded-full w-1/2" />
//                 </div>
//               </div>

//               {/* Floating Badge */}
//               <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg shadow-primary/10 p-3 border border-lavender/50 animate-float">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
//                     <span className="text-green-600 text-xs font-bold">✓</span>
//                   </div>
//                   <div>
//                     <p className="text-xs font-semibold text-primary">
//                       Terverifikasi
//                     </p>
//                     <p className="text-[10px] text-primary/40">Mitra Resmi</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Floating Stats */}
//               <div
//                 className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg shadow-primary/10 p-3 border border-lavender/50 animate-float"
//                 style={{ animationDelay: "2s" }}
//               >
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
//                     <span className="text-accent text-xs font-bold">★</span>
//                   </div>
//                   <div>
//                     <p className="text-xs font-semibold text-primary">4.9/5</p>
//                     <p className="text-[10px] text-primary/40">Rating</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>