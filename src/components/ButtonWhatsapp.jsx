import { useEffect, useState } from "react";
// import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";
// import { Button } from "./ui/button";

export default function ButtonWhatsapp() {
  // const [isVisible, setIsVisible] = useState(false);

  // useEffect(() => {
  //   const toggleVisibility = () => {
  //     if (window.scrollY > 300) {
  //       setIsVisible(true);
  //     } else {
  //       setIsVisible(false);
  //     }
  //   };

  //   window.addEventListener("scroll", toggleVisibility);
  //   return () => window.removeEventListener("scroll", toggleVisibility);
  // }, []);

  // const scrollToTop = () => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });
  // };

  return (
    <div
      // onClick={scrollToTop}
      className="fixed flex items-center bottom-4 right-5 md:bottom-10 md:right-10 w-12 h-12 md:w-16 md:h-16 rounded-full text-center text-white bg-gradient-to-r from-accent to-primary-light cursor-pointer animate-float"
      aria-label="Back to top"
      asChild
    >
      <MessageCircle className="mx-auto" />
    </div>
  );
}