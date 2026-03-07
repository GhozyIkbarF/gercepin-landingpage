import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ButtonWhatsapp from "./components/ButtonWhatsapp";
import Home from "./pages/Home";
import JoinMitra from "./pages/JoinMitra";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join-mitra" element={<JoinMitra />} />
      </Routes>
      <Footer />
      <ButtonWhatsapp />
    </div>
  );
}
