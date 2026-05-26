"use client";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function ContactPage() {
  const t = useTranslations("Contact");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        {/* Banner Section */}
        <section className="relative h-[250px] md:h-[350px] flex items-center justify-center text-arena overflow-hidden">
          <Image
            src="/img/asado.jpg"
            alt="La Milagrosa Estancia"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-tabaco/70 backdrop-blur-[2px]" />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-3">
              {t("title")}
            </h1>
            <p className="font-editorial text-base md:text-xl text-arena/80 tracking-wide">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Form Box */}
            <div className="bg-cream p-8 md:p-12 shadow-lg border border-arena/10 rounded-sm">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco mb-2">
                    {t("form_name")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-arena-light border border-tabaco/10 focus:border-trigo focus:outline-none p-3 text-sm text-tabaco transition-all duration-300 rounded-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco mb-2">
                      {t("form_email")} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-arena-light border border-tabaco/10 focus:border-trigo focus:outline-none p-3 text-sm text-tabaco transition-all duration-300 rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco mb-2">
                      {t("form_phone")}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-arena-light border border-tabaco/10 focus:border-trigo focus:outline-none p-3 text-sm text-tabaco transition-all duration-300 rounded-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco mb-2">
                    {t("form_message")} *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-arena-light border border-tabaco/10 focus:border-trigo focus:outline-none p-3 text-sm text-tabaco transition-all duration-300 rounded-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 bg-trigo text-tabaco text-xs tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md disabled:opacity-50"
                >
                  {status === "sending" ? t("form_sending") : t("form_send")}
                </button>

                {status === "success" && (
                  <p className="text-center text-xs tracking-wider text-green-700 font-semibold animate-fadeIn mt-2">
                    {t("form_success")}
                  </p>
                )}
              </form>
            </div>

            {/* Info Cards */}
            <div className="flex flex-col gap-10">
              <div>
                <h3 className="font-display text-2xl text-tabaco mb-6 font-normal">
                  {t("info_title")}
                </h3>
                <div className="w-[40px] h-[1px] bg-trigo mb-8" />
              </div>

              {/* Location */}
              <div className="flex gap-5 items-start">
                <div className="p-3 bg-cream text-trigo border border-arena/10 rounded-sm shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco/50 mb-1">
                    {t("info_location")}
                  </h4>
                  <p className="font-editorial text-base text-text-light">
                    {t("info_address")}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-5 items-start">
                <div className="p-3 bg-cream text-trigo border border-arena/10 rounded-sm shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco/50 mb-1">
                    {t("info_email")}
                  </h4>
                  <a href="mailto:info@lamilagrosa.com" className="font-editorial text-base text-text-light hover:text-trigo transition-colors duration-300">
                    info@lamilagrosa.com
                  </a>
                </div>
              </div>

              {/* Phone / Whatsapp */}
              <div className="flex gap-5 items-start">
                <div className="p-3 bg-cream text-trigo border border-arena/10 rounded-sm shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco/50 mb-1">
                    {t("info_phone")}
                  </h4>
                  <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer" className="font-editorial text-base text-text-light hover:text-trigo transition-colors duration-300">
                    +54 9 11 0000 0000
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
