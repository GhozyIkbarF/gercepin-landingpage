import { useState, useEffect } from "react";
import {
    Briefcase,
    Wrench,
    Heart,
    BookOpen,
    Code,
    Palette,
    ArrowRight,
    BrushCleaning,
    Motorbike,
    Car,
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
        icon: Motorbike,
        title: "Anterin Motor",
        desc: "Mitra terverifikasi, siap mengantarkan anda sampai tujuan dengan selamat.",
        category: "Jasa",
        price: "Rp 150.000",
        rating: 4.9,
        urlImage : "/assets/phone-mockup.png",
    },
     {
        icon: Car,
        title: "Anterin Mobil",
        desc: "Mitra terverifikasi, siap mengantarkan anda sampai tujuan dengan selamat.",
        category: "Jasa",
        price: "Rp 150.000",
        rating: 4.9,
        urlImage : "/assets/phone-mockup.png",
    },

     {
        icon: BrushCleaning,
        title: "Bersihin",
        desc: "Mitra terverifikasi, siap membersihkan rumah anda sampai kinclong.",
        category: "Jasa",
        price: "Rp 50.000",
        rating: 4.7,
        urlImage : "/assets/services/website-development.png",
    },
     {
        icon: Wrench,
        title: "Bengkelin",
        desc: "Mitra terverifikasi, siap memperbaiki kendaraan anda dengan sebaik mungkin.",
        category: "Jasa",
        price: "Rp 50.000",
        rating: 4.7,
        urlImage : "/assets/services/website-development.png",
    },
    // {
    //     icon: Heart,
    //     title: "Konsultasi Kesehatan",
    //     desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu kebutuhan kesehatan Anda.",
    //     category: "Jasa",
    //     price: "Rp 25.000",
    //     rating: 4.8,
    //     urlImage : "/assets/phone-mockup.png",
    // },
    // {
    //     icon: Wrench,
    //     title: "Jasa Perbaikan Rumah",
    //     desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu perbaikan rumah Anda.",
    //     category: "Jasa",
    //     price: "Rp 50.000",
    //     rating: 4.7,
    //     urlImage : "/assets/phone-mockup.png",
    // },
    // {
    //     icon: Palette,
    //     title: "Desain Grafis",
    //     desc: "Mitra terverifikasi, harga terjangkau, dan siap membantu kebutuhan desain Anda.",
    //     category: "Desain",
    //     price: "Rp 75.000",
    //     rating: 4.8,
    //     urlImage : "/assets/services/graphic-design.png",
    // },
    // {
    //     icon: Briefcase,
    //     title: "Jasa Profesional",
    //     desc: "Mitra terverifikasi, harga terjangkau, konsultasi bisnis dan manajemen profesional.",
    //     category: "Jasa",
    //     price: "Rp 100.000",
    //     rating: 4.6,
    //     urlImage : "/assets/services/professional-services.png",
    // },
    // {
    //     icon: BookOpen,
    //     title: "Tutor & Kursus",
    //     desc: "Mitra terverifikasi, harga terjangkau, bimbingan belajar untuk semua jenjang.",
    //     category: "Edukasi",
    //     price: "Rp 35.000",
    //     rating: 4.9,
    //     urlImage : "/assets/services/tutoring.png",
    // },
];

export default function Services() {
    const [active, setActive] = useState("Semua");
    const [ilustrator, setIlustrator] = useState('');

    useEffect(() => {
        setIlustrator(services[0].urlImage);
    },[services])

    const filtered =
        active === "Semua"
            ? services
            : services.filter((s) => s.category === active);

    const handleChangeIlustrator = (url) => {
        setIlustrator(url);
    };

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
                {/* <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300 cursor-pointer ${active === cat
                                    ? "bg-gradient-to-r from-accent to-primary-light text-white border-transparent shadow-md shadow-accent/20"
                                    : "bg-white text-primary/60 border-lavender hover:border-accent/40 hover:text-accent"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div> */}

                <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-6">
                    {/* Service Grid */}
                    <div className="lg:basis-3/4 grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
                        {filtered.map((service, i) => (
                            <div
                                key={i}
                                onMouseEnter={() => handleChangeIlustrator(service.urlImage)}
                                // onMouseLeave={() => handleChangeIlustrator("")}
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
                            </div>
                        ))}
                    </div>
                    <div className="lg:basis-1/4 h-full rounded-2xl">
                        <img
                            src={ilustrator || "/assets/services-illustration.png"}
                            alt={ilustrator || "Illustrator"}
                            className="w-full h-auto rounded-2xl animate-float"
                        />
                    </div>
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
