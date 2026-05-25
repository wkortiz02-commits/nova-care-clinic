"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Stethoscope,
  Sparkles,
  Smile,
  Apple,
  Brain,
  Video,
  ArrowRight,
} from "lucide-react";

const specialties = [
  {
    icon: Stethoscope,
    title: "Medicina General",
    description:
      "Consultas preventivas y diagnósticas con médicos generales altamente calificados y con amplia experiencia.",
    gradient: "from-blue-50 via-sky-50 to-[#DCEFF5]",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Sparkles,
    title: "Dermatología",
    description:
      "Cuidado especializado de la piel con tecnología de última generación y tratamientos estéticos avanzados.",
    gradient: "from-violet-50 via-purple-50 to-pink-50",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    icon: Smile,
    title: "Odontología",
    description:
      "Sonrisas perfectas con blanqueamiento, ortodoncia invisible y tratamientos dentales de última generación.",
    gradient: "from-emerald-50 via-teal-50 to-cyan-50",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: Apple,
    title: "Nutrición",
    description:
      "Planes nutricionales personalizados basados en tu genética y estilo de vida para resultados sostenibles.",
    gradient: "from-orange-50 via-amber-50 to-yellow-50",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    icon: Brain,
    title: "Psicología",
    description:
      "Apoyo emocional y salud mental con psicólogos certificados. Sesiones presenciales y en línea disponibles.",
    gradient: "from-sky-50 via-indigo-50 to-blue-50",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
  },
  {
    icon: Video,
    title: "Telemedicina",
    description:
      "Consultas médicas de alta calidad desde la comodidad de tu hogar con videollamada encriptada y segura.",
    gradient: "from-rose-50 via-red-50 to-orange-50",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];

function Card({
  s,
  index,
}: {
  s: (typeof specialties)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = s.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      className={`group relative bg-gradient-to-br ${s.gradient} rounded-2xl p-7 border border-white/70 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 cursor-pointer`}
    >
      <div
        className={`w-12 h-12 ${s.iconBg} rounded-xl flex items-center justify-center mb-5`}
      >
        <Icon size={22} className={s.iconColor} />
      </div>
      <h3 className="font-poppins font-semibold text-[#192A33] text-lg mb-2.5">
        {s.title}
      </h3>
      <p className="text-gray-600 text-sm font-inter leading-relaxed mb-6">
        {s.description}
      </p>
      <a
        href="#reservar"
        className="inline-flex items-center gap-1.5 text-[#192A33] text-sm font-semibold font-inter group-hover:gap-3 transition-all duration-300"
      >
        Reservar consulta
        <ArrowRight
          size={14}
          className="group-hover:translate-x-1 transition-transform"
        />
      </a>
    </motion.div>
  );
}

export default function Specialties() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="especialidades" className="py-16 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DCEFF5] text-[#192A33] text-sm font-medium font-inter mb-5">
            Especialidades Médicas
          </span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1B1B] mb-4 leading-tight">
            Atención integral para{" "}
            <span className="text-[#192A33]">toda tu familia</span>
          </h2>
          <p className="text-gray-500 text-lg font-inter max-w-2xl mx-auto">
            Contamos con especialistas certificados en múltiples áreas para
            brindarte la atención que mereces, cuando la necesitas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((s, i) => (
            <Card key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
