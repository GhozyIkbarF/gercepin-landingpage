import { Link } from "react-router-dom";

const footerLinks = {
  Platform: [
    { name: "Beranda", href: "/" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Cara Kerja", href: "/#tentang" },
    { name: "Harga", href: "#" },
  ],
  Perusahaan: [
    { name: "Tentang Kami", href: "#" },
    { name: "Karir", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Kontak", href: "#" },
  ],
  Bantuan: [
    { name: "FAQ", href: "#" },
    { name: "Pusat Bantuan", href: "#" },
    { name: "Kebijakan Privasi", href: "#" },
    { name: "Syarat & Ketentuan", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-purple text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="text-xl font-bold text-white">Gercepin</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Platform layanan terpercaya yang menghubungkan kebutuhan Anda
              dengan mitra profesional terverifikasi di seluruh Indonesia.
            </p>
            <div className="flex gap-3 mt-5">
              {["Instagram", "Twitter", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-medium hover:bg-accent/20 hover:border-accent/40 transition-colors"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm hover:text-accent-light transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Gercepin. All rights reserved.
          </p>
          <p className="text-xs">
            Made with 💜 in Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
