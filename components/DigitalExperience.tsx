"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, Bell, Zap, Bot, MessageCircle } from "lucide-react";

const sideFeatures = [
  {
    icon: Bell,
    title: "Recordatorios Automáticos",
    description:
      "Recibe alertas inteligentes por WhatsApp, SMS o email. Nunca olvides una cita importante.",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    icon: Zap,
    title: "Atención Rápida",
    description:
      "Tiempos de espera reducidos al mínimo sin sacrificar calidad ni calidez humana.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
];

const bottomFeatures = [
  {
    icon: Bot,
    title: "Asistente IA Médico",
    description:
      "Nuestro asistente de inteligencia artificial responde preguntas de salud básicas las 24 horas.",
    iconBg: "bg-[#DCEFF5]",
    iconColor: "text-[#192A33]",
  },
  {
    icon: MessageCircle,
    title: "Integración WhatsApp",
    description:
      "Gestiona citas, recibe resultados y comunícate con tu médico directamente por WhatsApp.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];
const TIME_SLOTS = ["9:00", "10:30", "14:00", "16:30"];

function toInputTime(t: string) {
  const [h, m = "00"] = t.split(":");
  return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
}

export default function DigitalExperience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday=0

  const isPast = (day: number) => {
    const d = new Date(year, month, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
    setSelectedDay(null);
  };

  const handleBook = () => {
    if (!selectedDay || !selectedTime) return;
    const dateStr = new Date(year, month, selectedDay).toISOString().split("T")[0];
    window.dispatchEvent(
      new CustomEvent("prefill-booking", {
        detail: { date: dateStr, time: toInputTime(selectedTime) },
      })
    );
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  };

  const canBook = selectedDay !== null && selectedTime !== null;

  return (
    <section id="experiencia" className="py-16 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DCEFF5] text-[#192A33] text-sm font-medium font-inter mb-5">
            Experiencia Digital
          </span>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1B1B] mb-4 leading-tight">
            Tecnología que{" "}
            <span className="text-[#192A33]">cuida de ti</span>
          </h2>
          <p className="text-gray-500 text-lg font-inter max-w-2xl mx-auto">
            Una plataforma diseñada para que tu experiencia médica sea tan
            cómoda y eficiente como debe ser.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Hero feature card — interactive calendar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 relative bg-[#192A33] rounded-3xl p-5 sm:p-8 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#DCEFF5]/12 translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#DCEFF5]/15 border border-[#DCEFF5]/20 flex items-center justify-center mb-6">
                <CalendarCheck size={26} className="text-[#DCEFF5]" />
              </div>
              <h3 className="font-poppins font-bold text-2xl text-white mb-3">
                Reservas Online
              </h3>
              <p className="text-[#DCEFF5]/65 font-inter leading-relaxed mb-7 max-w-md">
                Elige tu día y hora preferida. Te llevamos directo al formulario
                con todo listo.
              </p>

              {/* Interactive calendar */}
              <div className="bg-white/12 border border-white/15 rounded-2xl p-4 sm:p-5 w-full max-w-sm">
                {/* Month navigation */}
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[#DCEFF5] text-sm font-inter font-semibold">
                    {MONTH_NAMES[month]} {year}
                  </p>
                  <div className="flex gap-1">
                    <button
                      onClick={prevMonth}
                      className="w-6 h-6 rounded-md bg-white/5 text-[#DCEFF5]/60 text-xs flex items-center justify-center hover:bg-white/15 transition-colors"
                    >
                      ‹
                    </button>
                    <button
                      onClick={nextMonth}
                      className="w-6 h-6 rounded-md bg-white/5 text-[#DCEFF5]/60 text-xs flex items-center justify-center hover:bg-white/15 transition-colors"
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-0.5 mb-1">
                  {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                    <div
                      key={i}
                      className="text-center text-[#DCEFF5]/35 text-xs font-inter py-1"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-0.5 mb-3">
                  {/* Empty cells for offset */}
                  {Array.from({ length: firstWeekday }).map((_, i) => (
                    <div key={`e-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
                    const past = isPast(d);
                    const selected = selectedDay === d;
                    return (
                      <button
                        key={d}
                        disabled={past}
                        onClick={() => setSelectedDay(d)}
                        className={`text-center text-xs py-1.5 rounded-md font-inter transition-colors ${
                          past
                            ? "text-[#DCEFF5]/20 cursor-not-allowed"
                            : selected
                            ? "bg-[#DCEFF5] text-[#192A33] font-bold"
                            : "text-[#DCEFF5]/65 hover:bg-white/10 cursor-pointer"
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>

                {/* Time slots */}
                <div className="flex gap-2 flex-wrap mb-4">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-inter transition-colors ${
                        selectedTime === time
                          ? "bg-emerald-500 text-white font-semibold"
                          : "bg-white/6 text-[#DCEFF5]/60 hover:bg-white/15"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={handleBook}
                  disabled={!canBook}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold font-inter transition-all ${
                    canBook
                      ? "bg-[#DCEFF5] text-[#192A33] hover:bg-white cursor-pointer"
                      : "bg-white/10 text-[#DCEFF5]/30 cursor-not-allowed"
                  }`}
                >
                  {canBook
                    ? `Reservar el día ${selectedDay} a las ${selectedTime}`
                    : "Selecciona día y hora"}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Side features */}
          <div className="flex flex-col gap-6">
            {sideFeatures.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="bg-[#F4F6F8] rounded-2xl p-6 hover:shadow-md transition-all duration-300 group"
                >
                  <div
                    className={`w-12 h-12 ${f.iconBg} rounded-xl flex items-center justify-center mb-4`}
                  >
                    <Icon size={22} className={f.iconColor} />
                  </div>
                  <h3 className="font-poppins font-semibold text-[#192A33] mb-2 text-base">
                    {f.title}
                  </h3>
                  <p className="text-gray-600 text-sm font-inter leading-relaxed">
                    {f.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom features */}
          {bottomFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-[#F4F6F8] rounded-2xl p-6 hover:shadow-md transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 ${f.iconBg} rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon size={22} className={f.iconColor} />
                </div>
                <h3 className="font-poppins font-semibold text-[#192A33] mb-2 text-base">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-sm font-inter leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
