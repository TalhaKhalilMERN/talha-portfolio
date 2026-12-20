"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div>
      <button
        type="button"
        id="scroll-top"
        aria-label="Scroll to top"
        className={isVisible ? "active" : ""}
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}
      >
        <i className="bi bi-arrow-up-short" aria-hidden="true"></i>
      </button>
    </div>
  );
}
