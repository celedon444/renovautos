import Link from "next/link";
import Image from "next/image";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import ScrollToTop from "@/components/ui/ScrollToTop";
import PublicNavbar from "@/components/landing/PublicNavbar";
import HeroCarousel from "@/components/landing/HeroCarousel";
import FaqSection from "@/components/landing/FaqSection";
import InteractiveMap from "@/components/landing/InteractiveMap";
import BrandsMarquee from "@/components/landing/BrandsMarquee";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import {
  Wrench,
  Car,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Calendar,
  ChevronRight,
  Gauge,
  Award,
  Star,
} from "lucide-react";

export const metadata = {
  title: "Renovautos - Restauración Automotriz",
  description:
    "Restauración automotriz, mantenimiento preventivo, frenos, suspensión y diagnóstico computarizado en Santa Marta, Colombia.",
};

const SERVICES = [
  {
    icon: Wrench,
    title: "Mantenimiento Preventivo",
    badge: "Esencial",
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80",
    desc: "Cambio de aceite según especificaciones del fabricante, sustitución de filtros y revisión multipunto de 25 elementos críticos.",
    features: ["Aceites sintéticos y semisintéticos", "Filtros certificados", "Revisión de niveles y fugas"],
  },
  {
    icon: Gauge,
    title: "Diagnóstico Computarizado",
    badge: "Tecnología",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    desc: "Escáner automotriz avanzado multimarca: Check Engine, ABS, Airbag, sensores de oxígeno y calibración electrónica.",
    features: ["Reporte digital de escaneo", "Pruebas de actuadores", "Detección rápida de fallas eléctricas"],
  },
  {
    icon: ShieldCheck,
    title: "Frenos de Alta Seguridad",
    badge: "Seguridad",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    desc: "Rectificación y cambio de discos, pastillas cerámicas, purga de líquido DOT 4/5.1 y calibración de freno de mano.",
    features: ["Pastillas cerámicas sin chirridos", "Líquido de alta ebullición", "Prueba de frenado en ruta"],
  },
  {
    icon: Car,
    title: "Suspensión y Dirección",
    badge: "Confort",
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=80",
    desc: "Amortiguadores, tijeras, terminales, rótulas, rodamientos y alineación computarizada para un andar suave.",
    features: ["Prueba en fosa hidráulica", "Bujes y terminales reforzados", "Mayor estabilidad y confort"],
  },
  {
    icon: Award,
    title: "Embrague y Transmisión",
    badge: "Mecánica Mayor",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
    desc: "Cambio completo de kit de clutch, corrección de pedal duro o patinamiento, cambio de valvulina y sellado de fugas.",
    features: ["Repuestos originales", "Calibración de guaya o bombines", "Suavidad inmediata al pedal"],
  },
  {
    icon: Wrench,
    title: "Reparación y Restauración de Motor",
    badge: "Especialidad",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    desc: "Correa/cadena de tiempos, bomba de agua, empaquetaduras y erradicación total de fugas de aceite con torque exacto.",
    features: ["Torque exacto por manual de taller", "Garantía escrita en motor", "Pruebas de compresión"],
  },
];

const TESTIMONIALS = [
  {
    name: "Carlos Mario Restrepo",
    vehicle: "Renault Duster 2020",
    role: "Cliente Particular · Rodadero",
    avatar: "CM",
    text: "Lo mejor de Renovautos es la honestidad y atención directa. Me explicaron el diagnóstico del amortiguador con total claridad y me dieron el presupuesto antes de instalar nada. 100% transparente.",
    rating: 5,
  },
  {
    name: "Dayana Morales",
    vehicle: "Chevrolet Onix 2022",
    role: "Conductora Diaria · Santa Marta Centro",
    avatar: "DM",
    text: "Tenía una falla eléctrica que dos talleres no resolvieron. En Renovautos le pusieron el escáner, me explicaron exactamente el sensor averiado y en la misma tarde me entregaron el carro perfecto.",
    rating: 5,
  },
  {
    name: "Andrés Felipe Giraldo",
    vehicle: "Toyota Hilux 4x4",
    role: "Vehículo de Trabajo y Turismo",
    avatar: "AF",
    text: "Viajo mucho hacia La Guajira y Minca, necesito frenos y suspensión impecables. Los repuestos con precio claro y la garantía por escrito me dan total tranquilidad.",
    rating: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 flex flex-col selection:bg-brand-600 selection:text-white">

      {/* ── Navbar con Menú Hamburguesa ── */}
      <PublicNavbar />

      {/* ── Hero Section: Fondo Claro Suave, Equilibrado y Elegante ── */}
      <section id="inicio" className="relative overflow-hidden pt-8 lg:pt-12 pb-20 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafd] to-[#f4f6fa]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* Izquierda: Texto, CTAs y Buscador */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-2xs">
                RESTAURACIÓN Y PRECISIÓN MECÁNICA
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-[1.1]">
                Tu auto en manos de quien sabe
                y responde con garantía
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Diagnóstico computarizado, repuestos de calidad garantizada y presupuesto claro antes de iniciar cada trabajo. Sin secretos, sin sorpresas en la factura.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/agendar"
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 px-7 py-4 text-sm font-black text-white shadow-lg shadow-brand-600/25 transition-all hover:scale-105 active:scale-95"
              >
                <Calendar suppressHydrationWarning className="h-4 w-4" />
                <span>Agendar Turno</span>
                <ChevronRight suppressHydrationWarning className="h-4 w-4 opacity-80" />
              </Link>

              <a
                href="https://wa.me/573025449422?text=Hola%20Renovautos,%20quiero%20hacer%20una%20consulta%20para%20mi%20vehículo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#25D366]/60 bg-white hover:bg-[#25D366]/10 px-7 py-4 text-sm font-bold text-[#16a34a] shadow-xs transition-all active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4 fill-[#25D366]" />
                <span>Hablar por WhatsApp</span>
              </a>
            </div>

            {/* Mini Métricas */}
            <div className="grid grid-cols-3 gap-3.5 pt-1">
              {[
                { val: "+1,500", label: "Autos restaurados" },
                { val: "5 ★", label: "Calificación" },
                { val: "30 días", label: "Garantía escrita" },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-2xs">
                  <p className="text-base sm:text-xl font-black text-slate-900">{m.val}</p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Derecha: Carrusel Fotográfico Interactivo Simétrico */}
          <div className="lg:col-span-6 w-full flex items-center justify-center">
            <HeroCarousel />
          </div>
        </div>

        {/* Banda de Marcas con Marquesina Rotatoria Infinita */}
        <div className="max-w-[1440px] mx-auto mt-16 pb-2 relative z-10 space-y-5">
          <p className="text-center text-xs text-slate-500 font-semibold uppercase tracking-widest">
            Atendemos todas las marcas de autos en Santa Marta
          </p>
          <BrandsMarquee />
        </div>
      </section>

      {/* ── Catálogo de Servicios con Imágenes Automotrices ── */}
      <section id="servicios" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 bg-slate-100/50">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center space-y-5 max-w-2xl mx-auto">
            <span className="inline-block mb-5 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-bold text-slate-700 uppercase tracking-wider">
              Servicios Especializados
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Mecánica Profesional con Repuestos de Primera
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Atención directa por el mecánico dueño. No aprendices, no intermediarios, no sorpresas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={idx}
                  className="group rounded-3xl border border-slate-200/80 bg-white overflow-hidden transition-all duration-300 hover:border-slate-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                >
                  {/* Imagen del Servicio */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-800 shadow-sm border border-slate-200">
                      {s.badge}
                    </span>
                    <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
                      <Icon suppressHydrationWarning className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-black text-slate-900 text-base tracking-tight group-hover:text-brand-600 transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-slate-100 text-[11px] text-slate-700">
                      {s.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <CheckCircle2 suppressHydrationWarning className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/agendar"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-50 border border-slate-200 py-2.5 text-xs font-bold text-slate-800 transition-all hover:bg-brand-600 hover:text-white hover:border-brand-600 active:scale-95"
                    >
                      <span>Cotizar este Servicio</span>
                      <ChevronRight suppressHydrationWarning className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Pilares de Confianza ── */}
      <section id="por-que-nosotros" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 bg-white">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="rounded-full bg-slate-100 border border-slate-200 px-3.5 py-1 text-xs font-bold text-slate-700 uppercase tracking-wider inline-block mb-5">
              Nuestra Promesa de Servicio
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              ¿Por qué los Samarios confían en Renovautos?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Restauración y mecánica honesta, sin sorpresas en la cuenta y con el respaldo directo del dueño.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                number: "01",
                tag: "Garantía",
                title: "Garantía Certificada",
                desc: "30 días o 1.000 km en mano de obra. Si algo no queda al 100%, lo corregimos sin costo.",
              },
              {
                number: "02",
                tag: "Transparencia",
                title: "Diagnóstico Claro y Honesto",
                desc: "Te explicamos con precisión qué falla tiene tu vehículo y por qué requiere reparación. Cero dudas.",
              },
              {
                number: "03",
                tag: "Claridad",
                title: "Presupuesto sin Sorpresas",
                desc: "El precio que apruebas es el que pagas. Nada se hace sin tu visto bueno previo.",
              },
              {
                number: "04",
                tag: "Atención",
                title: "Atención Dedicada",
                desc: "Sin intermediarios. Kilmer Primiento interviene personalmente cada vehículo con repuestos de primer nivel.",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6 space-y-3 hover:border-slate-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative group"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="font-mono text-xs font-black text-slate-900 tracking-wider">
                    {p.number}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                    {p.tag}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base pt-1">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonios con Carrusel de Tarjetas ── */}
      <section id="testimonios" className="py-20 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 bg-slate-100/50">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-block mb-5 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-bold text-slate-700 uppercase tracking-wider shadow-2xs">
              Opiniones de Nuestros Clientes
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Lo que dicen en Santa Marta
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Reputación construida con honestidad, trato directo y cumplimiento en cada entrega.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm flex flex-col justify-between hover:border-slate-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} suppressHydrationWarning className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-800 font-black text-xs border border-slate-200">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{t.name}</p>
                      <p className="text-[10px] text-slate-500">{t.role}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md shrink-0">
                    {t.vehicle}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Post-Testimonios */}
          <div className="text-center pt-4">
            <Link
              href="/agendar"
              className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 hover:bg-brand-700 px-8 py-4 text-sm font-black text-white shadow-lg shadow-brand-600/20 transition-all hover:scale-105 active:scale-95"
            >
              <Calendar suppressHydrationWarning className="h-4 w-4" />
              <span>Únete a Nuestros Clientes Satisfechos</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ Interactivo (Acordeón) ── */}
      <FaqSection />

      {/* ── Ubicación con Mapa Interactivo ── */}
      <section id="ubicacion" className="py-20 px-4 sm:px-8 lg:px-12 bg-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto space-y-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-block mb-5 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-bold text-slate-700 uppercase tracking-wider shadow-2xs">
              ¿Dónde Estamos?
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Visítanos en Santa Marta
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Ubicación de fácil acceso desde el Rodadero, Mamatoco, El Centro y vía Gaira.
            </p>
          </div>

          <InteractiveMap />

          {/* Botones debajo del mapa */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/agendar"
              className="flex items-center gap-2 rounded-2xl bg-brand-600 hover:bg-brand-700 px-8 py-4 text-sm font-bold text-white shadow-md shadow-brand-600/20 hover:scale-105 transition-all active:scale-95"
            >
              <Calendar suppressHydrationWarning className="h-4 w-4" />
              <span>Agendar Turno en el Taller</span>
            </Link>

            <a
              href="https://wa.me/573025449422?text=Hola%20Renovautos,%20quiero%20agendar%20una%20revisión%20en%20el%20taller"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl border border-[#25D366]/60 bg-white hover:bg-[#25D366]/10 px-8 py-4 text-sm font-bold text-[#16a34a] hover:bg-[#25D366]/10 transition-all active:scale-95 shadow-xs"
            >
              <WhatsAppIcon className="h-4 w-4 fill-[#25D366]" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t border-slate-800 bg-[#0f172a] py-12 px-4 sm:px-8 lg:px-12 text-xs text-slate-400">
        <div className="max-w-[1440px] mx-auto space-y-8">
          {/* Fila Superior */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Marca */}
            <div className="space-y-4">
              <Link href="/" className="inline-block py-1">
                <Image
                  src="/brand/logo-horizontal-dark.png"
                  alt="Renovautos — Restauración Automotriz"
                  width={200}
                  height={48}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm">
                Restauración automotriz y mecánica de precisión en Santa Marta. Garantía certificada por escrito, repuestos de primera calidad y transparencia total.
              </p>
            </div>

            {/* Links */}
            <div className="space-y-3">
              <p className="font-bold text-white uppercase tracking-wider text-[11px]">Navegación</p>
              <div className="space-y-2 text-[11px]">
                <a href="#servicios" className="block hover:text-white transition-colors">Servicios Especializados</a>
                <a href="#testimonios" className="block hover:text-white transition-colors">Opiniones de Clientes</a>
                <a href="#faq" className="block hover:text-white transition-colors">Preguntas Frecuentes</a>
                <a href="#ubicacion" className="block hover:text-white transition-colors">Ubicación y Mapa</a>
              </div>
            </div>

            {/* Contacto */}
            <div className="space-y-3">
              <p className="font-bold text-white uppercase tracking-wider text-[11px]">Contacto Directo</p>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366] shrink-0" />
                  <span>+57 302 544 9422</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock suppressHydrationWarning className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                  <span>Lun – Dom: 8:00 AM – 6:00 PM</span>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <Link
                  href="/agendar"
                  className="rounded-xl bg-brand-600 px-3.5 py-2 text-[11px] font-bold text-white hover:bg-brand-700 transition-colors"
                >
                  Agendar Cita
                </Link>
                <Link
                  href="/login"
                  className="rounded-xl border border-slate-700 px-3.5 py-2 text-[11px] font-bold text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
                >
                  Portal Admin
                </Link>
              </div>
            </div>
          </div>

          {/* Fila Inferior */}
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500">
            <p>© 2026 Renovautos | Todos los derechos reservados.</p>
            <p className="flex items-center gap-1.5"></p>
          </div>
        </div>
      </footer>

      {/* ── Elementos Flotantes Globales ── */}
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}
