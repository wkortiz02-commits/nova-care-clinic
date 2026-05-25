"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  MessageCircle,
  ArrowRight,
  Shield,
  Star,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#192A33] overflow-hidden flex items-center">
      {/* Background atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full bg-[#DCEFF5]/10 blur-3xl" />
        <div className="absolute bottom-0 -left-48 w-[600px] h-[600px] rounded-full bg-[#DCEFF5]/6 blur-3xl" />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,239,245,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,239,245,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 sm:pt-28 sm:pb-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
        {/* ── Left content ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#DCEFF5]/15 border border-[#DCEFF5]/25 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#DCEFF5] text-sm font-inter font-medium">
              Atención digital disponible 24/7
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] text-white mb-6"
          >
            La nueva{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DCEFF5] to-[#DCEFF5]/60">
              experiencia
            </span>{" "}
            médica digital.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#DCEFF5]/70 text-base sm:text-lg lg:text-xl font-inter leading-relaxed mb-8 sm:mb-10 max-w-xl"
          >
            Agenda citas, recibe atención rápida y comunícate fácilmente con
            nuestros especialistas desde cualquier lugar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14"
          >
            <a
              href="#reservar"
              className="group flex items-center justify-center gap-2.5 px-7 py-4 bg-white text-[#192A33] font-semibold rounded-xl font-poppins hover:bg-[#DCEFF5] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Calendar size={18} />
              Agendar cita
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="https://wa.me/50600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-7 py-4 bg-emerald-500 text-white font-semibold rounded-xl font-poppins hover:bg-emerald-600 transition-all duration-300 shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:gap-8"
          >
            {[
              { icon: Users, value: "5,000+", label: "Pacientes activos" },
              { icon: Star, value: "4.9 / 5", label: "Calificación promedio" },
              { icon: Shield, value: "100%", label: "Privacidad garantizada" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DCEFF5]/15 border border-[#DCEFF5]/25 flex items-center justify-center">
                  <Icon size={18} className="text-[#DCEFF5]" />
                </div>
                <div>
                  <p className="text-white font-semibold font-poppins text-lg leading-none">
                    {value}
                  </p>
                  <p className="text-[#DCEFF5]/60 text-xs font-inter mt-0.5">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right visual — Doctor photo ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full h-[560px]">
            {/* Main doctor photo */}
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"
              alt="Doctora especialista NovaCare"
              className="absolute inset-0 w-full h-full object-cover object-top rounded-3xl"
            />
            {/* Dark gradient bottom for text readability */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#192A33] via-[#192A33]/20 to-transparent" />
            {/* Subtle side gradient */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#192A33]/40 to-transparent" />
            {/* Border */}
            <div className="absolute inset-0 rounded-3xl border border-[#DCEFF5]/20 pointer-events-none" />

            {/* Bottom overlay — doctor info */}
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <p className="text-[#DCEFF5]/70 text-xs font-inter uppercase tracking-widest mb-1">
                Especialista NovaCare
              </p>
              <p className="text-white font-poppins font-bold text-xl leading-tight">
                Dra. Andrea Solano
              </p>
              <p className="text-[#DCEFF5]/70 text-sm font-inter">
                Medicina Interna · 8 años de experiencia
              </p>
            </div>

            {/* Floating card — cita confirmada */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -left-8 bg-white rounded-2xl p-4 shadow-2xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-inter">
                    Cita confirmada
                  </p>
                  <p className="text-sm font-semibold font-poppins text-[#192A33]">
                    Lun 24 · 10:00 AM
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating card — rating */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute -bottom-4 -right-6 bg-white rounded-2xl p-4 shadow-2xl z-20"
            >
              <div className="flex items-center gap-2 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-xs font-inter text-gray-500">
                +500 reseñas verificadas
              </p>
            </motion.div>

            {/* Floating card — specialists */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute top-1/2 -right-10 -translate-y-1/2 bg-white rounded-2xl p-3 shadow-2xl z-20"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {[
                    "bg-blue-400",
                    "bg-emerald-400",
                    "bg-purple-400",
                    "bg-amber-400",
                  ].map((c, i) => (
                    <div
                      key={i}
                      className={`w-7 h-7 rounded-full ${c} border-2 border-white`}
                    />
                  ))}
                </div>
                <p className="text-xs font-inter text-gray-600 font-medium">
                  20+ especialistas
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 L1440,60 L1440,30 C1080,0 360,0 0,30 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
