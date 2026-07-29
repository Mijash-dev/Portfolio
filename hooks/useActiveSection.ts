"use client";

import { useEffect, useState } from "react";
import type { NavigationItem } from "@/data/navigation";

export function useActiveSection(initial: NavigationItem = "Home") {
  const [activeSection, setActiveSection] = useState<NavigationItem>(initial);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.getAttribute("data-name") as NavigationItem);
      }),
      { rootMargin: "-30% 0px -60%" },
    );
    document.querySelectorAll("section[data-name]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return activeSection;
}
