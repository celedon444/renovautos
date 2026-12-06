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
  Clock,
  Calendar,
  ChevronRight,
  Star,
  MapPin,
  ExternalLink,
} from "lucide-react";

export const metadata = {
  title: "Renovautos - Restauración Automotriz",
  description:
    "Restauración automotriz, mantenimiento preventivo, frenos, suspensión y diagnóstico computarizado en Santa Marta, Colombia.",
};

const SERVICES = [
  {
    title: "Mantenimiento Preventivo",
    badge: "Preventivo",
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80",
    desc: "Cambio de aceite según especificaciones del fabricante, sustitución de filtros y revisión multipunto de 25 elementos críticos.",
    features: ["Aceites sintéticos y semisintéticos", "Filtros certificados", "Revisión de niveles y fugas"],
  },
  {
    title: "Diagnóstico Computarizado",
    badge: "Escáner",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    desc: "Escáner automotriz avanzado multimarca: Check Engine, ABS, Airbag, sensores de oxígeno y calibración electrónica.",
    features: ["Reporte digital de escaneo", "Pruebas de actuadores", "Detección rápida de fallas eléctricas"],
  },
  {
    title: "Frenos de Alta Seguridad",
    badge: "Frenado",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    desc: "Rectificación y cambio de discos, pastillas cerámicas, purga de líquido DOT 4/5.1 y calibración de freno de mano.",
    features: ["Pastillas cerámicas sin chirridos", "Líquido de alta ebullición", "Prueba de frenado en ruta"],
  },
  {
    title: "Suspensión y Dirección",
    badge: "Estabilidad",
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=80",
    desc: "Amortiguadores, tijeras, terminales, rótulas, rodamientos y alineación computarizada para un andar suave.",
    features: ["Prueba en fosa hidráulica", "Bujes y terminales reforzados", "Mayor estabilidad y confort"],
  },
  {
    title: "Embrague y Transmisión",
    badge: "Tracción",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
    desc: "Cambio completo de kit de clutch, corrección de pedal duro o patinamiento, cambio de valvulina y sellado de fugas.",
    features: ["Repuestos originales", "Calibración de guaya o bombines", "Suavidad inmediata al pedal"],
  },
  {
    title: "Reparación y Restauración de Motor",
    badge: "Ingeniería",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    desc: "Correa/cadena de tiempos, bomba de agua, empaquetaduras y erradicación total de fugas de aceite con torque exacto.",
    features: ["Torque exacto por manual de taller", "Garantía escrita en motor", "Pruebas de compresión"],
  },
];

const TESTIMONIALS = [
  {
    name: "Hilary Isabel Parra Mattihut",
    role: "Reseña verificada · Google Maps",
    source: "Google Maps",
    avatar: "HP",
    text: "Muy buen servicio, excelente atención y trabajos de calidad. Súper recomendado, quedé muy satisfecha con el resultado",
    rating: 5,
  },
  {
    name: "Pablo García",
    role: "Reseña verificada · Google Maps",
    source: "Google Maps",
    avatar: "PG",
    text: "Muy buena atención",
    rating: 5,
  },
  {
    name: "Julio Gómez",
    role: "Reseña verificada · Google Maps",
    source: "Google Maps",
    avatar: "JG",
    text: "Excelente servicio",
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
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch relative z-10">
          {/* Izquierda: Texto, CTAs y Buscador */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-2xs">
                RESTAURACIÓN Y PRECISIÓN MECÁNICA
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-[1.1]">
                Devolvemos la potencia y seguridad a tu auto desde la primera visita
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Especialistas en diagnóstico, mecánica y restauración. Cotización clara de mano de obra antes de iniciar cada trabajo, sin secretos ni sorpresas en la factura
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
                { val: "100%", label: "Confiable y Seguro" },
                { val: "+5 años", label: "De Experiencia" },
                { val: "5 ★", label: "En Calificaciones" },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-2xs">
                  <p className="text-base sm:text-xl font-black text-slate-900">{m.val}</p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{m.label}</p>
                </div>
              ))} 
            </div>
          </div>

          {/* Derecha: Carrusel Fotográfico con la misma altura exacta que la columna izquierda */}
          <div className="lg:col-span-6 w-full relative">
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
              Mecánica especializada con atención personalizada
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Cada auto recibe la dedicación exclusiva de un técnico experto para asegurar soluciones reales y duraderas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, idx) => {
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
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/agendar"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-600 border border-brand-600 py-2.5 text-xs font-bold text-white shadow-sm shadow-brand-600/20 transition-all hover:bg-brand-700 hover:border-brand-700 active:scale-95"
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
                tag: "EXPERIENCIA",
                title: "Mano de Obra Calificada",
                desc: "Trabajamos bajo estándares técnicos rigurosos en cada ajuste, asegurando un funcionamiento óptimo y seguro antes de entregarte las llaves.",
              },
              {
                number: "02",
                tag: "HONESTIDAD",
                title: "Diagnóstico Claro y Honesto",
                desc: "Te mostramos exactamente qué falla presenta tu vehículo y por qué requiere intervención, hablándote claro y sin tecnicismos confusos.",
              },
              {
                number: "03",
                tag: "COMPROMISO",
                title: "Tiempos y Costos Claros",
                desc: "Respetamos tu tiempo y tu bolsillo con cotizaciones transparentes de mano de obra y fechas de entrega definidas desde el primer día.",
              },
              {
                number: "04",
                tag: "DEDICACIÓN",
                title: "Atención Personalizada",
                desc: "Sin intermediarios ni aprendices. Hablas directamente con el mecánico especialista que atiende tu vehículo de principio a fin.",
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
              Calificación 5.0 ★ en Google Maps · Reseñas reales de nuestros clientes en Santa Marta.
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
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-800 font-black text-xs border border-slate-200">
                      {t.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{t.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{t.role}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md shrink-0">
                    <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" aria-hidden="true">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                    </svg>
                    <span>{t.source}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Post-Testimonios: Dejar Reseña en Google Maps */}
          <div className="text-center pt-4">
            <a
              href="https://g.page/r/CQlgchZbwaX-EBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 px-8 py-4 text-sm font-black text-slate-900 shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
              <span>Déjanos tu Reseña en Google Maps</span>
              <ExternalLink suppressHydrationWarning className="h-4 w-4 text-slate-400" />
            </a>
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
              Fácil acceso en el sur de la ciudad, a pocos minutos del Aeropuerto, Bello Horizonte y El Rodadero.            </p>
          </div>

          <InteractiveMap />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t border-slate-800 bg-[#0f172a] py-14 px-4 sm:px-8 lg:px-12 text-xs text-slate-400">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Fila Superior: 3 Columnas Centradas con Texto Alineado a la Izquierda */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start md:justify-items-center">
            {/* Marca */}
            <div className="flex flex-col items-start text-left space-y-4">
              <Link href="/" className="inline-block py-1 transition-opacity hover:opacity-90">
                <Image
                  src="/brand/logo-horizontal-dark.png"
                  alt="Renovautos — Restauración Automotriz"
                  width={200}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
                Servicio automotriz confiable y restauración especializada en Santa Marta. Diagnósticos precisos, cuidado experto, transparencia total y dedicación en cada intervención para cuidar la vida útil de tu vehículo.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col items-start text-left space-y-3.5">
              <p className="font-bold text-white uppercase tracking-widest text-[11px]">Navegación</p>
              <div className="space-y-2.5 text-[11px]">
                <a href="#servicios" className="block hover:text-white transition-colors">Servicios Especializados</a>
                <a href="#por-que-nosotros" className="block hover:text-white transition-colors">Nuestra Garantía</a>
                <a href="#testimonios" className="block hover:text-white transition-colors">Opiniones de Clientes</a>
                <a href="#faq" className="block hover:text-white transition-colors">Preguntas Frecuentes</a>
                <a href="#ubicacion" className="block hover:text-white transition-colors">Ubicación y Mapa</a>
              </div>
            </div>

            {/* Contacto */}
            <div className="flex flex-col items-start text-left space-y-3.5">
              <p className="font-bold text-white uppercase tracking-widest text-[11px]">Contacto Directo</p>
              <div className="space-y-2.5 text-[11px]">
                <a
                  href="https://wa.me/573025449422?text=Hola%20Renovautos,%20quiero%20hacer%20una%20consulta%20para%20mi%20vehículo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-start gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366] shrink-0" />
                  <span>+57 302 544 9422</span>
                </a>
                <div className="flex items-center justify-start gap-2">
                  <Clock suppressHydrationWarning className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                  <span>Lun – Dom: 8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center justify-start gap-2">
                  <MapPin suppressHydrationWarning className="h-3.5 w-3.5 text-brand-400 shrink-0" />
                  <span>Calle 156 #7-15, Santa Marta</span>
                </div>
              </div>
              <div className="flex items-center justify-start gap-2.5 pt-1">
                <Link
                  href="/agendar"
                  className="rounded-xl bg-brand-600 px-4 py-2 text-[11px] font-bold text-white hover:bg-brand-700 transition-colors shadow-sm"
                >
                  Agendar Cita
                </Link>
                <Link
                  href="/login"
                  className="rounded-xl border border-slate-700 px-4 py-2 text-[11px] font-bold text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
                >
                  Portal Admin
                </Link>
              </div>
            </div>
          </div>

          {/* Fila Inferior */}
          <div className="border-t border-slate-800 pt-6 flex items-center justify-center text-center text-[11px] text-slate-500">
            <p>© 2026 Renovautos | Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* ── Elementos Flotantes Globales ── */}
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}
