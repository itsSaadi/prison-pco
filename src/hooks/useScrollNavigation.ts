"use client";
import { useEffect, useState, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";

const useScrollNavigation = (sections: string[], headerOffset: number = 64) => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();
  const router = useRouter();

  const memoizedSections = useMemo(() => sections, [sections]);

  const scrollToSection = (id: string) => {
    if (pathname !== "/") {
      router.push("/");
      if (id !== "home") {
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            const offsetPosition =
              element.getBoundingClientRect().top +
              window.scrollY -
              headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            setActiveSection(id);
          }
        }, 500); // Ensure the page has loaded before scrolling
      }
    } else {
      if (id !== "home") {
        const element = document.getElementById(id);
        if (element) {
          const offsetPosition =
            element.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const updateObserver = () => {
      const isMobile = window.innerWidth < 1024; // Adjust breakpoint if needed
      const observerOptions = {
        root: null,
        rootMargin: isMobile ? "-80px 0px 0px 0px" : "-64px 0px 0px 0px",
        threshold: 0.5, // 50% visibility required to activate
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      }, observerOptions);

      memoizedSections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });

      return () => {
        memoizedSections.forEach((id) => {
          const element = document.getElementById(id);
          if (element) observer.unobserve(element);
        });
        observer.disconnect();
      };
    };

    updateObserver();
    window.addEventListener("resize", updateObserver);

    return () => window.removeEventListener("resize", updateObserver);
  }, [memoizedSections]);

  return { activeSection, scrollToSection };
};

export default useScrollNavigation;
