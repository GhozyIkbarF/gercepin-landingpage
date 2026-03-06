import { Search, UserCheck, MessageSquare, CheckCircle } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Pilih Layanan",
    desc: "Cari dan telusuri, harga transparan, dan pilih layanan yang sesuai kebutuhan Anda.",
  },
  {
    num: "02",
    icon: UserCheck,
    title: "Pilih Mitra Terbaik",
    desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu kebutuhan Anda.",
  },
  {
    num: "03",
    icon: MessageSquare,
    title: "Diskusi & Sepakat",
    desc: "Mitra terverifikasi, harga terjangkau, diskusi langsung untuk menyepakati detail.",
  },
  {
    num: "04",
    icon: CheckCircle,
    title: "Selesai!",
    desc: "Mitra menyelesaikan tugas Anda dengan hasil berkualitas dan tepat waktu.",
  },
];

export default function HowItWorks() {
  return (
    <section id="tentang" className="py-20 bg-lavender-pale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Lebih dari{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              Sekadar Jasa
            </span>
          </h2>
          <p className="mt-3 text-primary/50 text-base max-w-xl mx-auto">
            4 langkah mudah untuk mendapatkan layanan terbaik di Gercepin
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative group bg-white rounded-2xl p-6 border border-lavender/50 hover:shadow-xl hover:shadow-accent/5 hover:border-accent/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Step Number */}
              <span className="text-5xl font-extrabold text-lavender/60 absolute top-4 right-4 select-none group-hover:text-accent/15 transition-colors">
                {step.num}
              </span>

              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-accent/20 flex items-center justify-center mb-5">
                <step.icon size={22} className="text-accent" />
              </div>

              <h3 className="text-lg font-semibold text-primary mb-2">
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
  );
}
