"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María Fernández",
    role: "Paciente · Dermatología",
    text: "Nunca imaginé que una consulta médica pudiera ser tan sencilla. Agendé en segundos, el doctor fue puntual y recibí mis resultados digitales el mismo día.",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&h=96&q=80",
  },
  {
    name: "Carlos Jiménez",
    role: "Paciente · Medicina General",
    text: "El asistente virtual me ayudó a entender mis síntomas antes de la consulta. La atención fue increíble y el seguimiento por WhatsApp es simplemente perfecto.",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=96&h=96&q=80",
  },
  {
    name: "Ana Rodríguez",
    role: "Paciente · Psicología",
    text: "Poder tener mis sesiones de psicología desde casa ha cambiado mi vida. La plataforma es muy intuitiva y mis datos siempre han estado completamente seguros.",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=96&h=96&q=80",
  },
  {
    name: "Luis Mora",
    role: "Paciente · Nutrición",
    text: "Mi nutricionista me envía los planes directamente por la app. Es como tener un especialista en el bolsillo. Los resultados han sido increíbles en solo 3 meses.",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=96&h=96&q=80",
  },
  {
    name: "Sofía Castro",
    role: "Paciente · Odontología",
    text: "Transformaron mi sonrisa y mi experiencia como paciente. Los recordatorios automáticos me ayudan a no olvidar controles. Tecnología al servicio de la salud.",
    photo:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=96&h=96&q=80",
  },
  {
    name: "Roberto Vargas",
    role: "Paciente · Telemedicina",
    text: "Vivo en una zona alejada y con NovaCare accedo a especialistas de primer nivel desde casa. La videollamada es perfecta y la atención excelente.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&h=96&q=80",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonios" className="py-16 md:py-28 bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#192A33] text-white text-sm font-medium font-inter mb-5">
            Testimonios
          </span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1B1B] mb-4 leading-tight">
            Lo que dicen{" "}
            <span className="text-[#192A33]">nuestros pacientes</span>
          </h2>
          <p className="text-gray-500 text-lg font-inter max-w-xl mx-auto mb-5">
            Más de 5,000 personas ya confían en NovaCare para su salud.
          </p>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className="fill-amber-400 text-amber-400"
              />
            ))}
            <span className="ml-2 text-gray-600 font-inter font-medium text-sm">
              4.9 / 5 · +500 reseñas verificadas
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={13}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote icon */}
              <Quote
                size={20}
                className="text-[#DCEFF5] mb-3 group-hover:text-[#192A33]/15 transition-colors"
              />

              {/* Text */}
              <p className="text-gray-600 font-inter leading-relaxed text-sm mb-6 flex-1">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0 ring-2 ring-[#DCEFF5]"
                />
                <div>
                  <p className="font-semibold font-poppins text-[#192A33] text-sm">
                    {t.name}
                  </p>
                  <p className="text-gray-400 text-xs font-inter">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
