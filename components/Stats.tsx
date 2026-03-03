"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

const stats = [
  { value: "98%", label: "Customer Satisfaction" },
  { value: "120+", label: "Projects Completed" },
  { value: "24/7", label: "Support Available" },
];

export default function Stats() {
  useEffect(() => {
    gsap.from(".stat-item", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.2,
      delay: 0.8,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="flex gap-10 mt-10 text-center">
      {stats.map((stat, index) => (
        <div key={index} className="stat-item">
          <h3 className="text-3xl font-bold">{stat.value}</h3>
          <p className="text-sm opacity-70">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}