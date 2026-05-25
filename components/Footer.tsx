"use client";

import { MapPin, Phone, Mail, Clock, Activity } from "lucide-react";

const services = [
  "Medicina General",
  "Dermatología",
  "Odontología",
  "Nutrición",
  "Psicología",
  "Telemedicina",
];

const company = [
  "Sobre NovaCare",
  "Nuestro Equipo",
  "Blog de Salud",
  "Trabaja con Nosotros",
  "Política de Privacidad",
];

function SocialIcon({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#DCEFF5]/15 flex items-center justify-center transition-colors group"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="text-gray-400 group-hover:text-[#DCEFF5] transition-colors">
        {children}
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1B1B1B] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-[#DCEFF5] flex items-center justify-center">
                <Activity size={18} className="text-[#192A33]" />
              </div>
              <span className="font-poppins font-bold text-xl">NovaCare</span>
            </div>
            <p className="text-gray-400 text-sm font-inter leading-relaxed mb-6">
              La nueva experiencia médica digital. Salud moderna, humana y
              accesible para todos desde Escazú, Costa Rica.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5">
              <SocialIcon href="#">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5 text-sm">
              Servicios
            </h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#especialidades"
                    className="text-gray-400 text-sm font-inter hover:text-[#DCEFF5] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5 text-sm">
              Empresa
            </h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 text-sm font-inter hover:text-[#DCEFF5] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5 text-sm">
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-[#DCEFF5] mt-0.5 flex-shrink-0"
                />
                <p className="text-gray-400 text-sm font-inter leading-relaxed">
                  Plaza Mayor, Local 201
                  <br />
                  Escazú, San José, Costa Rica
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-[#DCEFF5] flex-shrink-0" />
                <a
                  href="tel:+50600000000"
                  className="text-gray-400 text-sm font-inter hover:text-[#DCEFF5] transition-colors"
                >
                  +506 0000-0000
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-[#DCEFF5] flex-shrink-0" />
                <a
                  href="mailto:hola@novacare.cr"
                  className="text-gray-400 text-sm font-inter hover:text-[#DCEFF5] transition-colors"
                >
                  hola@novacare.cr
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-[#DCEFF5] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm font-inter">
                    Lun – Vie: 7:00 AM – 8:00 PM
                  </p>
                  <p className="text-gray-400 text-sm font-inter">
                    Sáb: 8:00 AM – 2:00 PM
                  </p>
                  <p className="text-emerald-400 text-xs font-inter mt-1">
                    Telemedicina 24 / 7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-inter">
            © 2025 NovaCare Clinic. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Privacidad", "Términos", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-500 text-sm font-inter hover:text-gray-300 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
