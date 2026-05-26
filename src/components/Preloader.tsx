"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 2500);

    const handleLoad = () => {
      setTimeout(() => setHidden(true), 800);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      id="pre"
      className="fixed inset-0 z-[9999] bg-tabaco flex items-center justify-center flex-col gap-4 transition-all duration-1000 ease-in-out"
    >
      <div className="relative w-32 h-32 opacity-0 animate-pre-in">
        <Image
          src="/img/logo.png"
          alt="La Milagrosa"
          fill
          priority
          className="object-contain"
        />
      </div>
      <div className="w-[60px] h-[1px] bg-silla opacity-0 animate-pre-in [animation-delay:0.3s]" />
      <div className="text-[0.65rem] tracking-[0.5em] uppercase text-silla font-medium opacity-0 animate-pre-in [animation-delay:0.5s]">
        Donde el polo se vive de verdad
      </div>
    </div>
  );
}
