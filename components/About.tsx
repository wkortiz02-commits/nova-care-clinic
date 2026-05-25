"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Award, HeartPulse } from "lucide-react";

const stats = [
  { value: "5,000+", label: "Pacientes atendidos" },
  { value: "20+", label: "Especialistas certificados" },
  { value: "98%", label: "Satisfacción del paciente" },
  { value: "5 años", label: "De experiencia digital" },
];

const features = [
  "Médicos certificados con experiencia comprobada",
  "Tecnología de punta para diagnósticos precisos",
  "Atención personalizada y genuinamente humana",
  "Resultados y recetas 100% digitales",
  "Confidencialidad y seguridad de datos garantizada",
];

const teamPhotos = [
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=96&h=96&q=80",
    name: "Dra. Solano",
  },
  {
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=96&h=96&q=80",
    name: "Dr. Méndez",
  },
  {
    src: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=96&h=96&q=80",
    name: "Dra. Torres",
  },
  {
    src: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=96&h=96&q=80",
    name: "Dr. Vargas",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="nosotros" className="py-16 md:py-28 bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Visual card ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative bg-[#192A33] rounded-3xl p-8 overflow-hidden">
              {/* Background glows */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#DCEFF5]/12 -translate-y-1/3 translate-x-1/3 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-[#DCEFF5]/8 translate-y-1/3 -translate-x-1/3 blur-3xl pointer-events-none" />

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 relative z-10 mb-5">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="bg-white/12 backdrop-blur-sm border border-white/15 rounded-2xl p-5"
                  >
                    <p className="font-poppins font-bold text-3xl text-white mb-1">
                      {stat.value}
                    </p>
                    <p className="text-[#DCEFF5]/70 text-sm font-inter">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Team doctors row */}
              <div className="relative z-10 bg-white/10 border border-white/15 rounded-2xl p-4 mb-4">
                <p className="text-[#DCEFF5]/60 text-xs font-inter uppercase tracking-widest mb-3">
                  Nuestro equipo médico
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {teamPhotos.map((doc, i) => (
                      <img
                        key={doc.name}
                        src={doc.src}
                        alt={doc.name}
                        title={doc.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-[#192A33]"
                        style={{ zIndex: teamPhotos.length - i }}
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-semibold font-poppins text-sm">
                      +16 especialistas más
                    </p>
                    <p className="text-[#DCEFF5]/55 text-xs font-inter">
                      Todos certificados y verificados
                    </p>
                  </div>
                </div>
              </div>

              {/* Certification badge */}
              <div className="relative z-10 flex items-center gap-4 bg-white/10 border border-white/15 rounded-2xl p-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/25 flex items-center justify-center flex-shrink-0">
                  <Award size={20} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-white font-semibold font-poppins text-sm">
                    Certificados internacionalmente
                  </p>
                  <p className="text-[#DCEFF5]/60 text-xs font-inter mt-0.5">
                    ISO 27001 · HIPAA Compliant · JCI Accredited
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-[#DCEFF5] opacity-25 blur-3xl pointer-events-none" />
          </motion.div>

          {/* ── Right: Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#192A33]/10 text-[#192A33] text-sm font-medium font-inter mb-5">
              Sobre NovaCare
            </span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1B1B] leading-tight mb-6">
              Creemos que la medicina debe ser{" "}
              <span className="text-[#192A33]">simple y humana.</span>
            </h2>
            <p className="text-gray-600 text-lg font-inter leading-relaxed mb-8">
              En NovaCare combinamos la tecnología más avanzada con el trato
              personalizado que cada paciente merece. Porque la salud no es solo
              un servicio — es una experiencia que transforma vidas.
            </p>

            <div className="space-y-3.5 mb-10">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#DCEFF5] flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={12} className="text-[#192A33]" />
                  </div>
                  <span className="text-gray-700 font-inter text-sm">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#reservar"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#192A33] text-white font-semibold rounded-xl font-poppins hover:bg-[#192A33]/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <HeartPulse size={18} />
                Conoce nuestro equipo
              </a>
              <a
                href="#especialidades"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white text-[#192A33] font-semibold rounded-xl font-poppins border border-gray-200 hover:border-[#192A33]/30 transition-all hover:shadow-md"
              >
                Ver especialidades
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
