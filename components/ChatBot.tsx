"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Msg = { from: "user" | "bot"; text: string };

const quickReplies = ["Agendar cita", "Horarios", "Ubicación", "Precios"];

function getResponse(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("cita") || t.includes("agendar") || t.includes("reservar"))
    return "¡Con gusto! Para agendar una cita, desplázate hasta la sección de reservas o indícame la especialidad que necesitas. También puedes escribirnos al +506 0000-0000 por WhatsApp.";
  if (t.includes("especialidad") || t.includes("servicio") || t.includes("especialidades"))
    return "Ofrecemos: Medicina General, Dermatología, Odontología, Nutrición, Psicología y Telemedicina. ¿Cuál te interesa?";
  if (t.includes("precio") || t.includes("costo") || t.includes("tarifa") || t.includes("cobr"))
    return "Los precios varían según la especialidad y el tipo de consulta. Te recomendamos contactarnos directamente: +506 0000-0000 o hola@novacare.cr";
  if (t.includes("horario") || t.includes("hora") || t.includes("cuando") || t.includes("atienden"))
    return "Atendemos de Lunes a Viernes de 7:00 AM a 8:00 PM, y Sábados de 8:00 AM a 2:00 PM. También contamos con telemedicina disponible 24/7.";
  if (t.includes("ubicacion") || t.includes("donde") || t.includes("dirección") || t.includes("ubicación"))
    return "Estamos ubicados en Plaza Mayor, Local 201, Escazú, San José, Costa Rica. A 200 metros del Mall Multiplaza.";
  return "Gracias por tu mensaje. Para una respuesta más detallada, contáctanos por WhatsApp: +506 0000-0000 o agenda una consulta con nosotros. 😊";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "¡Hola! 👋 Soy el asistente virtual de NovaCare. ¿En qué puedo ayudarte hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      { from: "bot", text: getResponse(text) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="bg-[#192A33] px-5 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#DCEFF5]/15 flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="text-[#DCEFF5]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold font-poppins text-sm">
                  Asistente NovaCare
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[#DCEFF5]/65 text-xs font-inter">
                    En línea · Respuesta inmediata
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[#DCEFF5]/50 hover:text-white transition-colors flex-shrink-0"
                aria-label="Cerrar chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-[#F4F6F8]">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.from === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-[#192A33] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot size={12} className="text-[#DCEFF5]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm font-inter leading-relaxed ${
                      msg.from === "user"
                        ? "bg-[#192A33] text-white rounded-tr-sm"
                        : "bg-white text-gray-700 shadow-sm rounded-tl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 py-2.5 flex gap-2 overflow-x-auto bg-white border-t border-gray-100 hide-scrollbar">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="flex-shrink-0 px-3 py-1.5 bg-[#DCEFF5] text-[#192A33] text-xs font-semibold rounded-full font-inter hover:bg-[#192A33] hover:text-white transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-2.5 bg-[#F4F6F8] rounded-xl text-sm font-inter text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#192A33]/15"
              />
              <button
                onClick={() => send(input)}
                className="w-10 h-10 bg-[#192A33] rounded-xl flex items-center justify-center hover:bg-[#192A33]/90 transition-colors flex-shrink-0"
                aria-label="Enviar mensaje"
              >
                <Send size={15} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-14 h-14 bg-[#192A33] rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow"
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} className="text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={22} className="text-white" />
            </motion.span>
          )}
        </AnimatePresence>

        {!open && (
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
