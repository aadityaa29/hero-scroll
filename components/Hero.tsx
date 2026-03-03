"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTablet: "(min-width: 640px) and (max-width: 1023px)",
        isMobile: "(max-width: 639px)",
      },
      (context) => {
        const { isDesktop, isTablet, isMobile } = context.conditions as any;

        gsap.set(".letter", {
          opacity: 0,
          y: 60,
          rotateX: -90,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: isDesktop
              ? "+=5000"
              : isTablet
              ? "+=3500"
              : "+=2500",
            scrub: isMobile ? 1.5 : 2.5,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Atmosphere
        tl.to(".bg-glow", {
          scale: 1.2,
          opacity: 0.6,
          duration: 2,
          ease: "none",
        });

        // Car Entry (different distance per screen)
        tl.fromTo(
          ".car",
          {
            x: isMobile ? "-120vw" : "-140vw",
            scale: isMobile ? 0.7 : 0.6,
          },
          {
            x: "0vw",
            scale: 1,
            duration: 3,
            ease: "none",
          }
        );

        // Text reveal
        tl.to(
          ".letter",
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: isMobile ? 0.04 : 0.06,
            duration: 1.5,
            ease: "none",
          },
          "-=1.5"
        );

        // Car exit
        tl.to(".car", {
          x: isMobile ? "120vw" : "130vw",
          scale: 1.1,
          duration: 3,
          ease: "none",
        });

        // Text fade
        tl.to(
          ".headline",
          {
            opacity: 0,
            scale: 0.9,
            filter: "blur(10px)",
            duration: 2,
            ease: "none",
          },
          "-=2"
        );
      }
    );

    return () => mm.revert();
  }, []);

  const text = "WELCOME ITZFIZZ".split("");

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full bg-[#050505] overflow-hidden flex items-center justify-center"
    >
      {/* Glow */}
      <div className="bg-glow absolute w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-blue-500/20 rounded-full blur-[120px] opacity-0" />

      {/* Headline */}
      <div className="z-10 pointer-events-none px-4">
        <h1 className="headline flex flex-wrap justify-center perspective-[1000px]">
          {text.map((char, i) => (
            <span
              key={i}
              className="letter inline-block text-white 
                         text-4xl sm:text-6xl md:text-8xl 
                         font-black tracking-tight"
            >
              {char}
            </span>
          ))}
        </h1>
      </div>

      {/* Car */}
      <div className="car absolute bottom-[12%] sm:bottom-[15%] left-1/2 -translate-x-1/2 
                      w-[90%] sm:w-[80%] md:w-full 
                      max-w-[700px] md:max-w-[900px] 
                      will-change-transform">
        <img
          src="/car.png"
          alt="Car"
          className="w-full h-auto drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
        />
        <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 
                        w-[80%] h-10 bg-black/70 blur-2xl rounded-full" />
      </div>
    </section>
  );
}