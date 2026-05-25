"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  Clock,
  Phone,
  User,
  MessageSquare,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const specialties = [
  "Medicina General",
  "Dermatología",
  "Odontología",
  "Nutrición",
  "Psicología",
  "Telemedicina",
];

const promises = [
  "Sin costos ocultos",
  "Confirmación en máx. 2 horas",
  "Cancelación gratuita 24h antes",
  "Clínica en Escazú, Costa Rica",
];

export default function BookingForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    specialty: "",
    date: "",
    time: "",
    message: "",
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const { date, time } = (e as CustomEvent<{ date: string; time: string }>).detail;
      setForm((f) => ({ ...f, date, time }));
    };
    window.addEventListener("prefill-booking", handler);
    return () => window.removeEventListener("prefill-booking", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full pl-10 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#DCEFF5]/30 font-inter text-sm focus:outline-none focus:border-[#DCEFF5]/40 focus:bg-white/8 transition-all";

  return (
    <section
      id="reservar"
      className="py-16 md:py-28 bg-[#192A33] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#DCEFF5]/5 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#DCEFF5]/5 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#DCEFF5]/10 border border-[#DCEFF5]/20 text-[#DCEFF5] text-sm font-medium font-inter mb-6">
              Agenda tu cita
            </span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
              Tu salud,{" "}
              <span className="text-[#DCEFF5]">en 60 segundos</span>
            </h2>
            <p className="text-[#DCEFF5]/65 text-lg font-inter leading-relaxed mb-10">
              Completa el formulario y uno de nuestros coordinadores confirmará
              tu cita en máximo 2 horas hábiles.
            </p>

            <div className="space-y-4">
              {promises.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[#DCEFF5]/75 font-inter text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={30} className="text-emerald-400" />
                </div>
                <h3 className="font-poppins font-bold text-white text-2xl mb-3">
                  ¡Solicitud recibida!
                </h3>
                <p className="text-[#DCEFF5]/65 font-inter leading-relaxed">
                  Te contactaremos en las próximas 2 horas hábiles para
                  confirmar tu cita y darte todos los detalles.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-5 sm:p-8 space-y-5"
              >
                <div>
                  <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <User
                      size={15}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DCEFF5]/35 pointer-events-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Ej. María García"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                    Teléfono
                  </label>
                  <div className="relative">
                    <Phone
                      size={15}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DCEFF5]/35 pointer-events-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+506 0000-0000"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                    Especialidad
                  </label>
                  <div className="relative">
                    <Stethoscope
                      size={15}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DCEFF5]/35 pointer-events-none"
                    />
                    <select
                      required
                      value={form.specialty}
                      onChange={(e) =>
                        setForm({ ...form, specialty: e.target.value })
                      }
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="" className="bg-[#192A33]">
                        Seleccionar
                      </option>
                      {specialties.map((s) => (
                        <option key={s} value={s} className="bg-[#192A33]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                      Fecha
                    </label>
                    <div className="relative">
                      <Calendar
                        size={15}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DCEFF5]/35 pointer-events-none"
                      />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className={`${inputClass} [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                      Hora
                    </label>
                    <div className="relative">
                      <Clock
                        size={15}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#DCEFF5]/35 pointer-events-none"
                      />
                      <input
                        type="time"
                        required
                        min="08:00"
                        max="18:00"
                        value={form.time}
                        onChange={(e) =>
                          setForm({ ...form, time: e.target.value })
                        }
                        className={`${inputClass} [color-scheme:dark]`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[#DCEFF5]/60 text-xs font-medium font-inter mb-2 uppercase tracking-widest">
                    Mensaje (opcional)
                  </label>
                  <div className="relative">
                    <MessageSquare
                      size={15}
                      className="absolute left-4 top-3.5 text-[#DCEFF5]/35"
                    />
                    <textarea
                      rows={3}
                      placeholder="Describe brevemente tu consulta..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#DCEFF5]/30 font-inter text-sm focus:outline-none focus:border-[#DCEFF5]/40 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-white text-[#192A33] font-bold rounded-xl font-poppins hover:bg-[#DCEFF5] transition-all hover:shadow-xl group"
                >
                  Solicitar mi cita
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
