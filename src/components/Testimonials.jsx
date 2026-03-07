import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import ChatBubble from "./ChatBubble";

const testimonials = [
    {
        name: "Rina Maharani",
        role: "Mahasiswa",
        avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=rina",
        // text: "Gercepin sangat membantu! Saya menemukan tutor untuk tugas akhir saya dengan cepat dan hasilnya luar biasa. Sangat direkomendasikan!",
        text: "Gercepin sangat membantu! Saya menemukan tutor untuk tugas akhir saya dengan cepat dan hasilnya luar biasa. Sangat direkomendasikan!",
        rating: 5,
        deg: -70,
        deg2: 70,
        bubbleClassName: "-top-1/2 -translate-y-1/2 -right-[calc(100%+10px)]"
    },
    {
        name: "Budi Santoso",
        role: "Pemilik UMKM",
        avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=budi",
        text: "Platform yang luar biasa! Saya menggunakan jasa desain grafis untuk branding toko saya dan hasilnya sangat memuaskan. Harga juga terjangkau.",
        rating: 5,
        deg: -40,
        deg2: 40,
        bubbleClassName: "-top-1/2 -translate-y-1/2 -right-[calc(100%+10px)]"
    },
    {
        name: "Siti Nurhaliza",
        role: "Mitra Gercepin",
        avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=siti",
        text: "Sebagai mitra Gercepin memberi saya akses ke banyak klien baru. Proses kerja yang transparan dan pembayaran tepat waktu!",
        rating: 5,
        deg2: 0,
        // bubbleClassName: "bottom-[calc(100%+10px)] -left-1/2 -translate-x-1/2"
        bubbleClassName: "-top-1/3 -right-[calc(100%+30px)] -translate-y-1/2"
    },
    {
        name: "Ahmad Fauzi",
        role: "Karyawan Swasta",
        avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=ahmad",
        text: "Butuh perbaikan AC mendesak dan langsung menemukan mitra di Gercepin. Respons cepat, harga jelas, dan pekerjaan rapi. Puas banget!",
        rating: 4,
        deg: 40,
        deg2: -40,
        bubbleClassName: "-top-1/4 -translate-y-1/2 -left-[calc(100%+10px)]"
    },
    {
        name: "Ahmad Fauzi",
        role: "Karyawan Swasta",
        avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=fauzi",
        text: " Puas banget!",
        // text: "Butuh perbaikan AC mendesak dan langsung menemukan mitra di Gercepin. Respons cepat, harga jelas, dan pekerjaan rapi. Puas banget!",
        rating: 4,
        deg: 70,
        deg2: -70,
        bubbleClassName: "-top-3/4 -translate-y-1/2 -left-[calc(100%+10px)]"
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const prev = () =>
        setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
    const next = () =>
        setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

    const t = testimonials[current];

    useEffect(() => {
        setCurrent(testimonials.length - 1);
    }, []);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center">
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

                {/* half circle */}
                <div className="p-28 h-56 sm:h-4/6 overflow-hidden">
                    <div className="relative flex items-center w-full max-w-4xl mx-auto h-48 sm:h-72 mb-6 flex justify-center">
                        <div className="absolute top-0 w-[320px] sm:w-[800px] h-[320px] sm:h-[800px] rounded-full border-2 border-accent bg-white">
                            {/* Wrapper rotate untuk bola-bola */}
                            <div className="relative w-full h-full">
                                {testimonials.map((item, i) => (
                                    <div
                                        key={i}
                                        className="hover:cursor-pointer absolute top-0 left-1/2 w-px h-full -translate-x-1/2"
                                        style={{ transform: `rotate(${item.deg}deg)` }}
                                    >
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" onMouseEnter={() => setCurrent(i)}>
                                            {/* Bola dengan efek shadow dan border */}
                                            <div
                                                className={`relative bg-[url(https://api.dicebear.com/7.x/lorelei/svg?seed=khanuun)] w-10 h-10 lg:w-20 lg:h-20 rounded-full bg-accent flex items-center justify-center`}>
                                                {
                                                    current == i && (
                                                        <ChatBubble
                                                            className={item.bubbleClassName}
                                                            style={{ transform: `rotate(${item.deg2}deg)` }}
                                                        >
                                                            <p className="text-xs text-white font-semibold w-full h-full mx-w-62 lg:max-w-[300px]">
                                                                {item.text}
                                                            </p>
                                                        </ChatBubble>
                                                    )
                                                }
                                                {/* <div className="w-20 h-20 rounded-full bg-accent-light/30 flex items-center justify-center"> */}
                                                {/* <span className="text-white font-bold text-sm">
                                                    {item.avatar}
                                                </span> */}
                                                {/* </div> */}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative top-2/3 w-full max-w-4xl mx-auto h-32 sm:h-42 mb-6 flex justify-center">
                            <div className="absolute top-0 w-[320px] h-[320px] rounded-full border-2 border-accent bg-white">
                                {/* Wrapper rotate untuk bola-bola */}
                                <div className="relative w-full h-full">
                                    {[-45, 45].map((deg, i) => (
                                        <div
                                            key={i}
                                            className="absolute top-0 left-1/2 w-px h-full -translate-x-1/2"
                                            style={{ transform: `rotate(${deg}deg)` }}
                                        >
                                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                                {/* Bola dengan efek shadow dan border */}
                                                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute buttom-0 left-0 w-full h-34 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
                </div>

                {/* Testimonial Card */}
                <div className="max-w-2xl mx-auto mt-20">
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
                                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${i === current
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
