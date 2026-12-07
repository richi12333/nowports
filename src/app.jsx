import React, { useState, useEffect } from 'react';
import {
  Ship,
  Plane,
  Truck,
  ShieldCheck,
  Landmark,
  Search,
  User,
  ShoppingCart,
  Lock,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Package,
  Clock,
  CreditCard,
  Building2,
  Link2,
  QrCode,
  Copy,
  Check,
  X,
  Phone,
  Mail,
  MessageSquare,
  Send,
  ChevronRight,
  Globe,
  FileText,
  AlertCircle,
  Sparkles,
  Menu,
  ExternalLink,
  Navigation,
  Box,
  BadgeCheck,
  LogOut,
  Loader2,
  Plus,
  Calendar,
  Scale,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

// --- DATA & CONSTANTS ---
const SERVICES = [
  {
    id: 'maritimo',
    name: 'Transporte marítimo',
    description: 'Transporte de grandes cantidades de mercancía entre países mediante barcos.',
    priceLabel: 'Cotización personalizada',
    demoPrice: 45000,
    demoTag: 'Precio de ejemplo para demostración',
    leadTime: '18 - 28 días hábiles',
    icon: Ship,
    image:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1000&q=80',
    alt: 'Buque portacontenedores de carga internacional navegando en océano abierto',
    badge: 'FCL / LCL Global',
  },
  {
    id: 'aereo',
    name: 'Transporte aéreo',
    description: 'Servicio de transporte de mercancías por avión para envíos que necesitan llegar más rápido.',
    priceLabel: 'Cotización personalizada',
    demoPrice: 28500,
    demoTag: 'Tarifa base de demostración',
    leadTime: '2 - 5 días hábiles',
    icon: Plane,
    image:
      'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1000&q=80',
    alt: 'Avión de carga comercial en plataforma logística internacional',
    badge: 'Express Internacional',
  },
  {
    id: 'terrestre',
    name: 'Transporte terrestre',
    description: 'Traslado de mercancías mediante camiones dentro del país o cruzando fronteras.',
    priceLabel: 'Cotización personalizada',
    demoPrice: 12800,
    demoTag: 'Tarifa base de demostración',
    leadTime: '1 - 4 días hábiles',
    icon: Truck,
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80',
    alt: 'Tractocamión de carga pesada en carretera de comercio exterior',
    badge: 'Nacional y Cross-Border',
  },
  {
    id: 'seguro',
    name: 'Seguro de mercancías',
    description: 'Servicio de protección para las mercancías durante su traslado.',
    priceLabel: 'Cotización personalizada',
    demoPrice: 3500,
    demoTag: 'Tarifa base de demostración',
    leadTime: 'Cobertura inmediata',
    icon: ShieldCheck,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    alt: 'Contenedores apilados en terminal portuaria asegurada',
    badge: 'Cobertura Puerta a Puerta',
  },
  {
    id: 'financiamiento',
    name: 'Financiamiento empresarial',
    description: 'Alternativa de financiamiento para clientes empresariales que cumplan los requisitos.',
    priceLabel: 'Según evaluación',
    demoPrice: 0,
    demoTag: '$0 MXN - Sujeto a evaluación crediticia',
    leadTime: 'Respuesta en 24 - 48 hrs',
    icon: Landmark,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    alt: 'Ejecutivos empresariales analizando líneas de crédito y comercio internacional',
    badge: 'Línea de Crédito B2B',
  },
];

const PURCHASE_STEPS = [
  {
    step: 1,
    title: 'Entrar a la tienda',
    desc: 'Acceso directo al portal web B2B con conexión cifrada SSL/TLS.',
  },
  {
    step: 2,
    title: 'Seleccionar un servicio',
    desc: 'Elige Transporte marítimo, aéreo, terrestre, seguro o financiamiento.',
  },
  {
    step: 3,
    title: 'Ingresar información',
    desc: 'Captura origen, destino, tipo de mercancía y peso o volumen.',
  },
  {
    step: 4,
    title: 'Solicitar cotización',
    desc: 'Obtén tarifa estimada en MXN y tiempo de tránsito al instante.',
  },
  {
    step: 5,
    title: 'Crear una cuenta',
    desc: 'Registra tu empresa o inicia sesión rápida con Google.',
  },
  {
    step: 6,
    title: 'Realizar el pago',
    desc: 'Paga con tarjeta, transferencia SPEI, enlace electrónico o crédito.',
  },
  {
    step: 7,
    title: 'Confirmación',
    desc: 'Recibe comprobante oficial con folio único y correo de respaldo.',
  },
  {
    step: 8,
    title: 'Seguimiento',
    desc: 'Monitorea ubicación, aduana y estado en tiempo real con tu guía.',
  },
];

const INITIAL_TRACKING_DB = {
  'NWP-2026-8492': {
    guide: 'NWP-2026-8492',
    service: 'Transporte marítimo (Contenedor 40" HC)',
    origin: 'Shanghái, China',
    destination: 'CDMX, México (vía Manzanillo)',
    cargo: 'Componentes Electrónicos Industriales',
    weight: '14,200 kg · 1 Contenedor 40" HC',
    status: 'En tránsito aduanal · Puerto de Manzanillo',
    eta: '24 de Diciembre, 2026',
    progress: 75,
    timeline: [
      {
        date: '02 Dic 2026 · 09:15 hrs',
        title: 'Recolección y consolidación en origen',
        detail: 'Contenedor sellado y validado en terminal de exportación.',
        location: 'Puerto de Yangshan, Shanghái',
        done: true,
      },
      {
        date: '05 Dic 2026 · 18:40 hrs',
        title: 'Zarpe internacional confirmado (Buque MSC Aurora)',
        detail: 'Travesía transpacífica monitoreada vía satélite AIS.',
        location: 'Océano Pacífico',
        done: true,
      },
      {
        date: '19 Dic 2026 · 07:30 hrs',
        title: 'Arribo a puerto mexicano y despacho aduanal',
        detail: 'Pedimento en validación y reconocimiento aduanero.',
        location: 'Aduana de Manzanillo, Colima',
        done: true,
        current: true,
      },
      {
        date: '24 Dic 2026 · Estimado',
        title: 'Entrega final en centro de distribución del cliente',
        detail: 'Traslado terrestre custodiado hacia bodega destino.',
        location: 'Parque Industrial Vallejo, CDMX',
        done: false,
      },
    ],
  },
  'NWP-2026-5104': {
    guide: 'NWP-2026-5104',
    service: 'Transporte aéreo Express',
    origin: 'Frankfurt, Alemania',
    destination: 'Monterrey, Nuevo León',
    cargo: 'Refacciones Automotrices de Precisión',
    weight: '850 kg · Carga Paletizada',
    status: 'Entregado y confirmado',
    eta: 'Entregado el 15 de Diciembre, 2026',
    progress: 100,
    timeline: [
      {
        date: '12 Dic 2026 · 11:00 hrs',
        title: 'Carga recibida en terminal aérea',
        detail: 'Inspección de seguridad y emisión de guía aérea AWB.',
        location: 'Aeropuerto de Frankfurt (FRA)',
        done: true,
      },
      {
        date: '13 Dic 2026 · 22:15 hrs',
        title: 'Vuelo de carga aterrizado y liberado en aduana',
        detail: 'Despacho exprés concluido sin incidencias.',
        location: 'Aeropuerto Int. de Monterrey (MTY)',
        done: true,
      },
      {
        date: '15 Dic 2026 · 14:20 hrs',
        title: 'Entrega confirmada con firma digital',
        detail: 'Mercancía recibida a entera conformidad por almacén.',
        location: 'Apodaca, Nuevo León',
        done: true,
        current: true,
      },
    ],
  },
};

const SOCIAL_NETWORKS = [
  {
    name: 'Facebook',
    handle: '@NowportsLatam',
    description: 'Promociones, información de servicios y noticias.',
    color: 'from-blue-600 to-blue-700',
    url: '#redes-sociales',
  },
  {
    name: 'Instagram',
    handle: '@nowports',
    description: 'Fotografías, infografías y videos sobre logística.',
    color: 'from-purple-600 to-pink-600',
    url: '#redes-sociales',
  },
  {
    name: 'LinkedIn',
    handle: 'Nowports',
    description: 'Información empresarial, alianzas comerciales y casos de éxito.',
    color: 'from-blue-700 to-indigo-800',
    url: '#redes-sociales',
  },
  {
    name: 'TikTok',
    handle: '@nowports.logistica',
    description: 'Videos cortos que expliquen cómo funcionan los envíos internacionales.',
    color: 'from-zinc-900 to-purple-900',
    url: '#redes-sociales',
  },
  {
    name: 'YouTube',
    handle: 'Nowports Oficial',
    description: 'Tutoriales para contratar servicios y dar seguimiento a las mercancías.',
    color: 'from-red-600 to-rose-700',
    url: '#redes-sociales',
  },
];

// --- HELPER FUNCTIONS ---
const formatMXN = (amount) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
  }).format(amount);

const mapFirebaseUser = (fbUser) => {
  if (!fbUser) return null;
  let savedCorp = {};
  try {
    savedCorp = JSON.parse(localStorage.getItem(`nowports_corp_${fbUser.uid}`) || '{}');
  } catch {
    savedCorp = {};
  }
  const email = fbUser.email || '';
  const domainPart = email.includes('@') ? email.split('@')[1].split('.')[0] : '';
  const defaultCompany = domainPart
    ? domainPart.charAt(0).toUpperCase() + domainPart.slice(1) + ' S.A. de C.V.'
    : 'Empresa Registrada';

  return {
    id: fbUser.uid,
    name: fbUser.displayName || email.split('@')[0] || 'Usuario Empresarial',
    email,
    avatar: fbUser.photoURL || null,
    company: savedCorp.company || defaultCompany,
    rfc: savedCorp.rfc || 'XAXX010101000',
    provider: 'google',
  };
};

// --- VECTOR LOGO COMPONENT ---
function NowportsLogo({ light = true }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] shadow-lg shadow-blue-600/25">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M4 18V6L12 14V6"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 14L20 6V18"
            stroke="#C4B5FD"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="6" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`text-xl font-extrabold tracking-tight leading-none ${
            light ? 'text-white' : 'text-zinc-950'
          }`}
        >
          now<span className="text-[#2563EB]">ports</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-widest mt-0.5 ${
            light ? 'text-purple-300' : 'text-purple-700'
          }`}
        >
          Logística Digital B2B
        </span>
      </div>
    </div>
  );
}

// --- GOOGLE ICON SVG ---
function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

// --- REUSABLE RICH TRACKING PANEL (USED IN SECTION & MODAL) ---
function TrackingPanel({
  trackingInput,
  setTrackingInput,
  trackingDB,
  trackedShipment,
  trackingError,
  onSearch,
}) {
  return (
    <div className="space-y-6">
      {/* Search Bar & Sample Guides */}
      <div className="rounded-2xl border border-white/15 bg-[#111827] p-5 sm:p-6 shadow-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-3.5 h-5 w-5 text-purple-400"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Número de guía de rastreo"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder="Ingresa tu folio o guía (ej. NWP-2026-8492)"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] pl-12 pr-4 py-3 text-sm font-mono uppercase text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-7 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Rastrear envío
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium">Guías de prueba clicables:</span>
          {Object.keys(trackingDB).map((code) => {
            const active = trackedShipment?.guide === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onSearch(code)}
                className={`rounded-lg border px-3 py-1.5 font-mono font-bold transition ${
                  active
                    ? 'border-purple-400 bg-purple-600/30 text-white'
                    : 'border-blue-500/30 bg-blue-950/50 text-blue-300 hover:bg-blue-900/60 hover:text-white'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </div>

      {trackingError && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-2xl border border-red-500/40 bg-red-950/60 p-4 text-sm font-medium text-red-200"
        >
          <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
          <span>{trackingError}</span>
        </div>
      )}

      {trackedShipment && (
        <div className="rounded-2xl border border-white/15 bg-[#111827] overflow-hidden shadow-2xl">
          {/* Header Banner of Shipment */}
          <div className="bg-gradient-to-r from-[#09090B] via-[#172554] to-[#3B0764] p-6 sm:p-7 border-b border-white/10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 text-xs font-mono font-bold text-purple-200">
                  <Package className="h-3.5 w-3.5 text-blue-400" />
                  Guía: {trackedShipment.guide}
                </div>
                <h3 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-white">
                  {trackedShipment.service}
                </h3>
                <p className="mt-1 text-sm text-blue-200 flex items-center gap-2">
                  <span>{trackedShipment.origin}</span>
                  <ArrowRight className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>{trackedShipment.destination}</span>
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {trackedShipment.status}
                </span>
                <span className="text-xs text-slate-300">
                  Avance logístico: <strong className="text-white">{trackedShipment.progress}%</strong>
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
              <div className="h-3 w-full rounded-full bg-black/50 p-0.5 border border-white/10 overflow-hidden">
                <div
                  style={{ width: `${trackedShipment.progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-indigo-400 to-[#7C3AED] transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* 4 Telemetry Metadata Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border-b border-white/10">
            <div className="bg-[#111827] p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                Origen
              </p>
              <p className="mt-1 text-sm font-bold text-white">{trackedShipment.origin}</p>
            </div>
            <div className="bg-[#111827] p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Navigation className="h-3.5 w-3.5 text-purple-400" />
                Destino
              </p>
              <p className="mt-1 text-sm font-bold text-white">{trackedShipment.destination}</p>
            </div>
            <div className="bg-[#111827] p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-blue-400" />
                Mercancía y Carga
              </p>
              <p className="mt-1 text-sm font-bold text-white">{trackedShipment.cargo}</p>
              <p className="text-xs text-slate-400 mt-0.5">{trackedShipment.weight}</p>
            </div>
            <div className="bg-[#111827] p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                Entrega Estimada (ETA)
              </p>
              <p className="mt-1 text-sm font-bold text-emerald-300">{trackedShipment.eta}</p>
            </div>
          </div>

          {/* Visual Vertical Timeline */}
          <div className="p-6 sm:p-7 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-300">
              Bitácora de movimientos y aduana
            </h4>
            <div className="relative space-y-4 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/15">
              {trackedShipment.timeline.map((event, idx) => (
                <div key={idx} className="relative flex items-start gap-4 pl-1">
                  <div
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                      event.current
                        ? 'border-purple-300 bg-[#7C3AED] text-white shadow-lg shadow-purple-600/50'
                        : event.done
                        ? 'border-blue-400 bg-[#2563EB] text-white'
                        : 'border-white/20 bg-[#09090B] text-slate-500'
                    }`}
                  >
                    {event.done ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div
                    className={`flex-1 rounded-xl border p-4 ${
                      event.current
                        ? 'border-purple-500/40 bg-purple-950/25'
                        : 'border-white/10 bg-[#09090B]/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-white">{event.title}</p>
                      <span className="text-[11px] font-mono text-slate-400">{event.date}</span>
                    </div>
                    {event.detail && (
                      <p className="mt-1 text-xs text-slate-300">{event.detail}</p>
                    )}
                    <p className="mt-1.5 text-xs font-semibold text-blue-300 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {event.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MAIN APPLICATION ---
export default function App() {
  // Navigation & UI State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(1);
  const [toast, setToast] = useState(null);

  // User Session State (Connected to Firebase Auth + Google)
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  // Quote Calculator State
  const [quoteForm, setQuoteForm] = useState({
    serviceId: 'maritimo',
    origin: 'Shanghái, China',
    destination: 'CDMX, México',
    cargoType: 'Mercancía general paletizada',
    weightVolume: '1200',
    unit: 'kg',
  });
  const [quoteResult, setQuoteResult] = useState(null);

  // Cart & Checkout State
  const [cart, setCart] = useState([
    {
      uid: 'init-1',
      serviceId: 'maritimo',
      name: 'Transporte marítimo',
      detail: 'Ruta estándar internacional · Tarifa de demostración',
      price: 45000,
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Tracking State
  const [trackingDB, setTrackingDB] = useState(INITIAL_TRACKING_DB);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [trackingInput, setTrackingInput] = useState('NWP-2026-8492');
  const [trackedShipment, setTrackedShipment] = useState(INITIAL_TRACKING_DB['NWP-2026-8492']);
  const [trackingError, setTrackingError] = useState('');

  // Contact & Legal Modals
  const [contactSent, setContactSent] = useState(false);
  const [legalModal, setLegalModal] = useState(null);

  // Live Chat Widget State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      from: 'bot',
      text: '¡Hola! Soy el asistente virtual de Nowports. ¿En qué te ayudo hoy? Puedes preguntarme sobre cotizaciones, pagos SPEI o rastreo de envíos.',
    },
  ]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 4200);
  };

  // --- FIREBASE AUTH LISTENER ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setUser(mapFirebaseUser(fbUser));
        setActiveWorkflowStep((prev) => Math.max(prev, 5));
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Close modals on Escape key (W3C Accessibility)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setAccountModalOpen(false);
        setCartOpen(false);
        setCheckoutOpen(false);
        setTrackingModalOpen(false);
        setLegalModal(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // --- HANDLERS ---
  const handleSelectServiceForQuote = (serviceId) => {
    setQuoteForm((prev) => ({ ...prev, serviceId }));
    setActiveWorkflowStep(3);
    const el = document.getElementById('cotizaciones');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    showToast('Servicio cargado en el cotizador interactivo');
  };

  const handleAddToCart = (service, customPrice = null, customDetail = null) => {
    const finalPrice = customPrice !== null ? customPrice : service.demoPrice;
    const newItem = {
      uid: `${service.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      serviceId: service.id,
      name: service.name,
      detail: customDetail || `${service.badge} · Tarifa de demostración`,
      price: finalPrice,
    };
    setCart((prev) => [...prev, newItem]);
    setActiveWorkflowStep((prev) => Math.max(prev, 2));
    showToast(`"${service.name}" agregado a tu contratación`);
  };

  const handleRemoveFromCart = (uid) => {
    setCart((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleCalculateQuote = (e) => {
    e.preventDefault();
    const selectedService = SERVICES.find((s) => s.id === quoteForm.serviceId) || SERVICES[0];
    const qty = Math.max(1, parseFloat(quoteForm.weightVolume) || 1);

    let estimatedPrice = selectedService.demoPrice;
    if (selectedService.id === 'financiamiento') {
      estimatedPrice = 0;
    } else {
      const multiplier =
        quoteForm.unit === 'contenedores'
          ? qty * 0.92
          : Math.max(1, qty / 1000) * 0.85;
      estimatedPrice = Math.round(selectedService.demoPrice * multiplier);
    }

    const result = {
      service: selectedService,
      origin: quoteForm.origin,
      destination: quoteForm.destination,
      cargoType: quoteForm.cargoType,
      weightVolume: `${qty} ${quoteForm.unit}`,
      estimatedPrice,
      leadTime: selectedService.leadTime,
    };
    setQuoteResult(result);
    setActiveWorkflowStep(4);
    showToast('Cotización calculada en tiempo real');
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      setCartOpen(true);
      showToast('Selecciona al menos un servicio en el panel para continuar al pago');
      return;
    }
    setCartOpen(false);
    if (!user) {
      setActiveWorkflowStep(5);
      setAccountModalOpen(true);
      showToast('Inicia sesión con Google o registra tu empresa para continuar al pago');
    } else {
      setActiveWorkflowStep(6);
      setCheckoutOpen(true);
    }
  };

  const handlePaymentSuccess = (paymentDetails) => {
    const folio = `NWP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;

    const newShipment = {
      guide: folio,
      service: cart.map((i) => i.name).join(' + '),
      origin: quoteResult?.origin || 'Puerto de Manzanillo / Origen Corporativo',
      destination: quoteResult?.destination || 'CDMX, México',
      cargo: quoteResult?.cargoType || 'Carga Comercial B2B',
      weight: quoteResult?.weightVolume || '1 Contenedor Estándar',
      status: 'Orden confirmada · Programando recolección',
      eta: 'En programación logística (24 hrs)',
      progress: 25,
      timeline: [
        {
          date: 'Hoy · Justo ahora',
          title: 'Contratación pagada y folio generado',
          detail: `Pago validado mediante ${paymentDetails.method}.`,
          location: 'Portal Digital Nowports (www.nowports.com)',
          done: true,
          current: true,
        },
        {
          date: 'Próximo paso · En 12 hrs',
          title: 'Asignación de operador y documentación aduanal',
          detail: 'Preparación de carta porte, pedimento y manifiesto de carga.',
          location: 'Centro de Control Logístico Nowports',
          done: false,
        },
        {
          date: 'Tránsito internacional',
          title: 'Recolección en origen y monitoreo GPS',
          detail: 'Inicio de ruta internacional con alertas en tiempo real.',
          location: quoteResult?.origin || 'Origen designado',
          done: false,
        },
      ],
    };

    setTrackingDB((prev) => ({ ...prev, [folio]: newShipment }));
    setTrackingInput(folio);
    setTrackedShipment(newShipment);

    setOrderConfirmation({
      folio,
      date: new Date().toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      items: [...cart],
      subtotal,
      iva,
      total,
      method: paymentDetails.method,
      reference: paymentDetails.reference,
      customer: user || {
        name: 'Cliente Empresarial',
        company: 'Empresa Registrada S.A. de C.V.',
        email: 'operaciones@empresa.com.mx',
        rfc: 'XAXX010101000',
      },
    });

    setCart([]);
    setCheckoutOpen(false);
    setActiveWorkflowStep(7);
  };

  const handleTrackSearch = (codeToSearch) => {
    const cleanCode = (codeToSearch || trackingInput).trim().toUpperCase();
    setTrackingInput(cleanCode);
    if (trackingDB[cleanCode]) {
      setTrackedShipment(trackingDB[cleanCode]);
      setTrackingError('');
      setActiveWorkflowStep(8);
    } else {
      setTrackedShipment(null);
      setTrackingError(
        `No encontramos registros para la guía "${cleanCode}". Prueba con NWP-2026-8492 o NWP-2026-5104.`
      );
    }
  };

  const handleChatSend = (customPrompt) => {
    const text = (customPrompt || chatInput).trim();
    if (!text) return;

    const userMsg = { from: 'user', text };
    const lower = text.toLowerCase();
    let reply =
      'Con gusto te apoyo. Puedes cotizar directamente en la sección "Cotizaciones", iniciar sesión con Google en "Mi cuenta" o rastrear tu carga con la guía de prueba NWP-2026-8492.';

    if (lower.includes('cotiz') || lower.includes('precio') || lower.includes('costo')) {
      reply =
        'En nuestra sección "Cotizaciones" calculamos al instante tarifas en MXN para transporte marítimo ($45,000 base), aéreo ($28,500 base), terrestre ($12,800 base) y seguro ($3,500 base).';
    } else if (lower.includes('spei') || lower.includes('pago') || lower.includes('tarjeta')) {
      reply =
        'Aceptamos tarjetas de crédito y débito (prioritarios), transferencias SPEI con CLABE interbancaria inmediata, enlaces electrónicos de pago y financiamiento empresarial.';
    } else if (lower.includes('rastreo') || lower.includes('guia') || lower.includes('guía')) {
      reply =
        'Haz clic en "Rastrear mercancía" en el menú superior o baja a la sección "Rastreo" e ingresa NWP-2026-8492 para ver el avance en puerto y aduana.';
    } else if (lower.includes('google') || lower.includes('cuenta') || lower.includes('sesion')) {
      reply =
        'Puedes iniciar sesión con tu cuenta de Google en un clic desde el botón "Mi cuenta" del encabezado para guardar tu perfil empresarial y RFC.';
    }

    setChatMessages((prev) => [...prev, userMsg, { from: 'bot', text: reply }]);
    if (!customPrompt) setChatInput('');
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] font-sans antialiased selection:bg-[#7C3AED] selection:text-white">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-4 z-50 flex items-center gap-3 rounded-xl border border-blue-500/30 bg-[#09090B] px-4 py-3 text-sm font-medium text-white shadow-2xl"
        >
          <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP SSL/TLS INFRASTRUCTURE TRUST BAR */}
      <div className="bg-[#09090B] border-b border-white/10 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Certificado SSL/TLS Activo · Cifrado de datos 256-bit
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <Globe className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              Dominio oficial propuesto: <strong className="text-white">www.nowports.com</strong>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-purple-300 font-medium">Atención B2B México y Latinoamérica</span>
          </div>
        </div>
      </div>

      {/* FIXED RESPONSIVE HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            aria-label="Nowports Inicio"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <NowportsLogo light />
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-4">
            {[
              { label: 'Inicio', href: '#inicio' },
              { label: 'Servicios', href: '#servicios' },
              { label: 'Cotizaciones', href: '#cotizaciones' },
              { label: 'Proceso de compra', href: '#proceso-compra' },
              { label: 'Rastreo', href: '#rastreo' },
              { label: 'Distribución', href: '#distribucion' },
              { label: 'Métodos de pago', href: '#metodos-pago' },
              { label: 'Redes sociales', href: '#redes-sociales' },
              { label: 'Contacto', href: '#contacto' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded px-1 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setTrackingModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/40 bg-purple-950/50 px-3 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-900/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <Search className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span className="hidden sm:inline">Rastrear mercancía</span>
              <span className="sm:hidden">Rastreo</span>
            </button>

            <button
              type="button"
              onClick={() => setAccountModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={`Foto de perfil de ${user.name}`}
                  className="h-4 w-4 rounded-full object-cover ring-1 ring-blue-400"
                />
              ) : (
                <User className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              )}
              <span className="max-w-[110px] truncate">
                {authLoading ? 'Cargando...' : user ? user.name.split(' ')[0] : 'Mi cuenta'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Carrito de contratación con ${cart.length} servicios`}
              className="relative inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-blue-600/25 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Contratación</span>
              <span className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black/40 px-1.5 text-[11px] font-extrabold text-white">
                {cart.length}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menú de navegación"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="xl:hidden border-t border-white/10 bg-[#09090B] px-4 py-4 space-y-2"
          >
            {[
              { label: 'Inicio', href: '#inicio' },
              { label: 'Servicios', href: '#servicios' },
              { label: 'Cotizaciones', href: '#cotizaciones' },
              { label: 'Proceso de compra', href: '#proceso-compra' },
              { label: 'Rastreo en vivo', href: '#rastreo' },
              { label: 'Distribución', href: '#distribucion' },
              { label: 'Métodos de pago', href: '#metodos-pago' },
              { label: 'Redes sociales', href: '#redes-sociales' },
              { label: 'Contacto', href: '#contacto' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main>
        {/* 1. HERO SECTION */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#09090B] text-white py-16 sm:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#7C3AED]/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/50 px-3.5 py-1.5 text-xs font-semibold text-blue-300">
                  <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
                  Plataforma Digital de Comercio Exterior · México
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
                  Logística internacional{' '}
                  <span className="bg-gradient-to-r from-[#2563EB] via-blue-400 to-[#7C3AED] bg-clip-text text-transparent">
                    inteligente y transparente
                  </span>{' '}
                  para tu empresa
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl border-l-4 border-[#7C3AED] pl-4">
                  Nowports es una empresa que ofrece servicios de logística y transporte
                  internacional para otras empresas. A través de nuestra tienda virtual, los
                  clientes podrán consultar servicios, solicitar cotizaciones, contratar transportes y
                  dar seguimiento a sus mercancías.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#cotizaciones"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/30 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Cotizar envío ahora
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setTrackingModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                  >
                    <Search className="h-4 w-4 text-purple-400" aria-hidden="true" />
                    Rastrear mercancía
                  </button>

                  {!user && (
                    <button
                      type="button"
                      onClick={() => setAccountModalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-950/40 px-5 py-3.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-900/50 hover:text-white"
                    >
                      <GoogleIcon />
                      Acceso con Google
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                  <div>
                    <p className="text-2xl font-extrabold text-white">+120</p>
                    <p className="text-xs text-slate-400">Rutas marítimas y aéreas</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-blue-400">24/7</p>
                    <p className="text-xs text-slate-400">Visibilidad y rastreo GPS</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-purple-400">100%</p>
                    <p className="text-xs text-slate-400">Contratación digital B2B</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl border border-white/15 bg-[#111827] p-3 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=80"
                    alt="Terminal internacional de contenedores con buque portacontenedores y grúas"
                    className="h-72 sm:h-80 w-full rounded-xl object-cover"
                  />
                  <div className="mt-3 rounded-xl bg-[#09090B] p-4 border border-white/10">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                      <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        Envío activo en tiempo real
                      </span>
                      <span className="font-mono text-purple-300">NWP-2026-8492</span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      Shanghái → Puerto de Manzanillo → CDMX
                    </p>
                    <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CATÁLOGO DE SERVICIOS */}
        <section id="servicios" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
                Portafolio B2B
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
                Servicios de logística y transporte internacional
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Selecciona cualquiera de nuestras soluciones logísticas para generar una cotización
                personalizada o agregarla directamente a tu orden de contratación empresarial.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => {
                const IconComponent = service.icon;
                return (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-xl"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                        <img
                          src={service.image}
                          alt={service.alt}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-[#09090B]/85 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white border border-white/15">
                          <IconComponent className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                          {service.badge}
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#09090B]">{service.name}</h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="mt-5 rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-200/80">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                              {service.priceLabel}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {service.leadTime}
                            </span>
                          </div>
                          <p className="mt-1 text-lg font-extrabold text-[#09090B]">
                            {service.demoPrice > 0
                              ? `${formatMXN(service.demoPrice)}`
                              : '$0.00 MXN'}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            {service.demoTag}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSelectServiceForQuote(service.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#2563EB] bg-white px-4 py-2.5 text-xs font-bold text-[#1D4ED8] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        Cotizar envío
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(service)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                      >
                        Agregar para contratar
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. COTIZACIONES EN TIEMPO REAL */}
        <section
          id="cotizaciones"
          className="py-20 bg-[#09090B] text-white border-y border-white/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400">
                  Cotizador Inteligente B2B
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Calcula el costo y tiempo de tu embarque al instante
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Ingresa los datos operativos de tu carga. Nuestro motor estima la tarifa en pesos
                  mexicanos (MXN) y te permite enviarla directo al proceso de contratación.
                </p>

                <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Ventajas de cotizar en Nowports
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      Tarifas transparentes sin cargos ocultos en puerto o frontera.
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      Integración directa con seguro de mercancías y despacho aduanal.
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      Posibilidad de diferir el pago mediante financiamiento empresarial.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleCalculateQuote}
                  className="rounded-2xl border border-white/15 bg-[#111827] p-6 sm:p-8 shadow-2xl space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quote-service"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Servicio logístico requerido
                      </label>
                      <select
                        id="quote-service"
                        value={quoteForm.serviceId}
                        onChange={(e) =>
                          setQuoteForm({ ...quoteForm, serviceId: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.priceLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-origin"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Origen (Ciudad / Puerto)
                      </label>
                      <div className="relative">
                        <MapPin
                          className="absolute left-3.5 top-3.5 h-4 w-4 text-blue-400"
                          aria-hidden="true"
                        />
                        <input
                          id="quote-origin"
                          type="text"
                          required
                          value={quoteForm.origin}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, origin: e.target.value })
                          }
                          placeholder="Ej. Shanghái, Laredo, Manzanillo"
                          className="w-full rounded-xl border border-white/15 bg-[#09090B] pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-destination"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Destino (Ciudad / Aduana)
                      </label>
                      <div className="relative">
                        <Navigation
                          className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-400"
                          aria-hidden="true"
                        />
                        <input
                          id="quote-destination"
                          type="text"
                          required
                          value={quoteForm.destination}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, destination: e.target.value })
                          }
                          placeholder="Ej. CDMX, Monterrey, Veracruz"
                          className="w-full rounded-xl border border-white/15 bg-[#09090B] pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-cargo"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Tipo de mercancía
                      </label>
                      <div className="relative">
                        <Package
                          className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="quote-cargo"
                          type="text"
                          required
                          value={quoteForm.cargoType}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, cargoType: e.target.value })
                          }
                          placeholder="Ej. Electrónica, Textil, Maquinaria"
                          className="w-full rounded-xl border border-white/15 bg-[#09090B] pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-weight"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Peso / Volumen
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="quote-weight"
                          type="number"
                          min="1"
                          required
                          value={quoteForm.weightVolume}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, weightVolume: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        />
                        <select
                          aria-label="Unidad de medida"
                          value={quoteForm.unit}
                          onChange={(e) =>
                            setQuoteForm({ ...quoteForm, unit: e.target.value })
                          }
                          className="rounded-xl border border-white/15 bg-[#09090B] px-3 py-3 text-sm text-white focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                        >
                          <option value="kg">kg</option>
                          <option value="contenedores">Contenedores</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-purple-600/25 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Calcular cotización en tiempo real
                  </button>

                  {quoteResult && (
                    <div
                      aria-live="polite"
                      className="mt-6 rounded-2xl border border-blue-500/40 bg-gradient-to-br from-blue-950/60 to-purple-950/60 p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <div>
                          <span className="text-xs font-bold uppercase text-blue-300">
                            Cotización Estimada Lista
                          </span>
                          <h3 className="text-lg font-extrabold text-white">
                            {quoteResult.service.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-extrabold text-white">
                            {formatMXN(quoteResult.estimatedPrice)}
                          </p>
                          <p className="text-xs text-purple-300">
                            Tiempo estimado: {quoteResult.leadTime}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                        <div>
                          <span className="text-slate-400">Ruta:</span> {quoteResult.origin} →{' '}
                          {quoteResult.destination}
                        </div>
                        <div>
                          <span className="text-slate-400">Carga:</span> {quoteResult.cargoType} (
                          {quoteResult.weightVolume})
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleAddToCart(
                            quoteResult.service,
                            quoteResult.estimatedPrice,
                            `${quoteResult.origin} → ${quoteResult.destination} (${quoteResult.weightVolume})`
                          );
                          setCartOpen(true);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#09090B] transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <ShoppingCart className="h-4 w-4 text-[#2563EB]" />
                        Enviar cotización al carrito y contratar
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROCESO DE COMPRA DIGITAL (8 PASOS INTERACTIVOS) */}
        <section id="proceso-compra" className="py-20 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
                  Flujo Operativo Digital
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
                  Proceso de compra
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Ejecuta de inicio a fin los 8 pasos para contratar y rastrear tus embarques
                  internacionales en nuestra tienda virtual.
                </p>
              </div>
              <div className="rounded-xl bg-white px-4 py-2.5 border border-slate-200 text-xs font-bold text-[#1D4ED8] shadow-sm">
                Paso actual en tu sesión: Paso {activeWorkflowStep} de 8
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PURCHASE_STEPS.map((item) => {
                const isCompleted = item.step <= activeWorkflowStep;
                return (
                  <div
                    key={item.step}
                    onClick={() => {
                      setActiveWorkflowStep(item.step);
                      if (item.step === 2)
                        document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
                      if (item.step === 3 || item.step === 4)
                        document
                          .getElementById('cotizaciones')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      if (item.step === 5) setAccountModalOpen(true);
                      if (item.step === 6) handleProceedToCheckout();
                      if (item.step === 8)
                        document.getElementById('rastreo')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveWorkflowStep(item.step);
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isCompleted
                        ? 'border-[#2563EB]/40 bg-white shadow-md'
                        : 'border-slate-200 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold ${
                          isCompleted
                            ? 'bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.step}
                      </span>
                      {isCompleted && (
                        <CheckCircle2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#09090B]">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. RASTREO DE MERCANCÍA EN TIEMPO REAL (SECCIÓN DEDICADA) */}
        <section
          id="rastreo"
          className="py-20 bg-[#09090B] text-white border-y border-white/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400">
                Paso 8 · Visibilidad Logística 24/7
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Rastreo de mercancía en tiempo real
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Consulta la ubicación exacta, despacho aduanal y bitácora completa de tus
                embarques internacionales con tu número de guía Nowports.
              </p>
            </div>

            <TrackingPanel
              trackingInput={trackingInput}
              setTrackingInput={setTrackingInput}
              trackingDB={trackingDB}
              trackedShipment={trackedShipment}
              trackingError={trackingError}
              onSearch={handleTrackSearch}
            />
          </div>
        </section>

        {/* 6. CANALES DE DISTRIBUCIÓN */}
        <section id="distribucion" className="py-20 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
                Cobertura Multimodal
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
                Nuestros canales de distribución
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-[#2563EB] mb-4">
                  <Ship className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#09090B]">Transporte marítimo</h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Permite trasladar grandes cantidades de mercancía entre países mediante barcos.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/10 text-[#7C3AED] mb-4">
                  <Plane className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#09090B]">Transporte aéreo</h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Es una opción para mercancías que necesitan llegar más rápido.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-[#1D4ED8] mb-4">
                  <Truck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#09090B]">Transporte terrestre</h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Utiliza camiones para mover mercancías dentro del país o cruzar fronteras.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#09090B] via-[#111827] to-[#1E1B4B] p-6 sm:p-8 text-white shadow-xl border border-purple-500/30">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED]">
                  <Box className="h-7 w-7 text-white" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-purple-300">
                    Operación Puerta a Puerta · Proceso de entrega
                  </span>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                    El cliente proporciona el origen y destino de su mercancía. Nowports organiza el
                    transporte, recoge la carga, prepara los documentos necesarios y realiza el
                    traslado. El cliente puede consultar el estado de su mercancía hasta confirmar la
                    entrega.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. MÉTODOS DE PAGO ELECTRÓNICO */}
        <section id="metodos-pago" className="py-20 bg-[#F8FAFC] border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
                  Pasarela Segura SSL/TLS
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
                  Métodos de pago empresariales
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Contamos con los mecanismos financieros requeridos para agilizar la contratación de
                  tus embarques en pesos mexicanos (MXN).
                </p>
              </div>
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="inline-flex items-center gap-2 rounded-xl bg-[#09090B] px-5 py-3 text-xs font-bold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Abrir pasarela de pago ({cart.length})
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  title: 'Tarjetas de crédito',
                  tag: 'Prioritario',
                  desc: 'Visa, Mastercard y AMEX corporativas con validación inmediata.',
                  icon: CreditCard,
                },
                {
                  title: 'Tarjetas de débito',
                  tag: 'Prioritario',
                  desc: 'Cargo directo a cuenta empresarial con protección 3D Secure.',
                  icon: CreditCard,
                },
                {
                  title: 'Transferencias SPEI',
                  tag: 'Prioritario',
                  desc: 'CLABE interbancaria única y referencia automática 24/7.',
                  icon: Building2,
                },
                {
                  title: 'Enlaces de pago',
                  tag: 'Digital',
                  desc: 'Liga URL y código QR para aprobación rápida del área de tesorería.',
                  icon: Link2,
                },
                {
                  title: 'Financiamiento',
                  tag: 'Crédito B2B',
                  desc: 'Línea de crédito sujeta a evaluación para clientes recurrentes.',
                  icon: Landmark,
                },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold text-[#6D28D9]">
                          {m.tag}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#09090B]">{m.title}</h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. REDES SOCIALES COMERCIALES */}
        <section id="redes-sociales" className="py-20 bg-[#09090B] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400">
                Comunidad y Contenido
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Síguenos en nuestras redes sociales
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Mantente actualizado sobre comercio internacional, tutoriales de rastreo y casos de
                éxito empresarial.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {SOCIAL_NETWORKS.map((net) => (
                <a
                  key={net.name}
                  href={net.url}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`Perfil oficial propuesto de ${net.name}: ${net.handle}`);
                  }}
                  className="group rounded-2xl border border-white/10 bg-[#111827] p-5 transition hover:-translate-y-1 hover:border-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${net.color} text-white font-extrabold text-sm shadow-lg`}
                  >
                    {net.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">{net.name}</h3>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-slate-400 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs font-medium text-blue-400 mt-0.5">{net.handle}</p>
                  <p className="mt-2.5 text-xs text-slate-300 leading-relaxed">{net.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CONTACTO Y ATENCIÓN A CLIENTES */}
        <section id="contacto" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
                  Soporte Empresarial
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
                  Contacto y atención a clientes
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  ¿Necesitas asesoría personalizada sobre despacho aduanal, contenedores completos o
                  líneas de crédito? Nuestro equipo comercial te responde.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Correo corporativo
                      </p>
                      <p className="text-sm font-bold text-[#09090B]">contacto@nowports.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C3AED]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Línea de atención B2B
                      </p>
                      <p className="text-sm font-bold text-[#09090B]">+52 (55) 8526-4900</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Horario de atención
                      </p>
                      <p className="text-sm font-bold text-[#09090B]">
                        Lunes a Viernes · 08:00 a 20:00 hrs (Centro de México)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                    showToast('Mensaje enviado al equipo comercial de Nowports');
                  }}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 shadow-sm space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        defaultValue={user?.name || ''}
                        placeholder="Ej. Laura Méndez"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#09090B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        Empresa
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        defaultValue={user?.company || ''}
                        placeholder="Razón social"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#09090B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Correo electrónico empresarial
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      defaultValue={user?.email || ''}
                      placeholder="nombre@empresa.com.mx"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#09090B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Detalles de tu consulta logística
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      placeholder="Indícanos qué mercancía deseas importar o exportar..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#09090B] focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Enviar solicitud de contacto
                  </button>

                  {contactSent && (
                    <p
                      role="status"
                      className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2"
                    >
                      ¡Gracias! Un asesor logístico de Nowports se pondrá en contacto contigo a la
                      brevedad.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#09090B] text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="space-y-4">
              <NowportsLogo light />
              <p className="text-xs text-slate-400 leading-relaxed">
                Soluciones digitales de transporte marítimo, aéreo, terrestre, seguro de carga y
                financiamiento para empresas.
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                SSL/TLS Certificado Activo
              </div>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                Navegación
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#inicio" className="hover:text-white">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-white">
                    Servicios
                  </a>
                </li>
                <li>
                  <a href="#cotizaciones" className="hover:text-white">
                    Cotizaciones
                  </a>
                </li>
                <li>
                  <a href="#proceso-compra" className="hover:text-white">
                    Proceso de compra
                  </a>
                </li>
                <li>
                  <a href="#distribucion" className="hover:text-white">
                    Canales de distribución
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                Operación y Soporte
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setTrackingModalOpen(true)}
                    className="hover:text-white"
                  >
                    Rastrear mercancía
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setAccountModalOpen(true)}
                    className="hover:text-white"
                  >
                    Mi cuenta empresarial
                  </button>
                </li>
                <li>
                  <a href="#metodos-pago" className="hover:text-white">
                    Métodos de pago
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:text-white">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                Marco Legal y Redes
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-white text-left"
                  >
                    Aviso de Privacidad (LFPDPPP)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="hover:text-white text-left"
                  >
                    Términos y Condiciones (PROFECO)
                  </button>
                </li>
                <li className="pt-2 text-slate-400">
                  Dominio propuesto: <strong className="text-white">www.nowports.com</strong>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Nowports. Todos los derechos reservados.</p>
            <p className="text-center sm:text-right font-medium text-purple-300">
              Los precios, el dominio y los perfiles sociales son propuestas para montar la
              demostración comercial.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING LIVE CHAT WIDGET */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatOpen ? (
          <div
            role="dialog"
            aria-label="Chat en vivo Nowports"
            className="w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#09090B] via-[#1D4ED8] to-[#7C3AED] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <div>
                  <p className="text-xs font-extrabold">Soporte en Vivo Nowports</p>
                  <p className="text-[10px] text-blue-100">En línea · Respuesta inmediata</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Cerrar chat en vivo"
                className="rounded-lg p-1 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-64 overflow-y-auto p-3.5 space-y-2.5 bg-[#F8FAFC]">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                      msg.from === 'user'
                        ? 'bg-[#2563EB] text-white font-medium'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-1.5 overflow-x-auto px-3 py-2 bg-white border-t border-slate-100">
              {['Cotizaciones', 'Pagos SPEI', 'Rastreo guía', 'Acceso Google'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChatSend(chip)}
                  className="shrink-0 rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-semibold text-[#6D28D9] hover:bg-purple-100"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleChatSend();
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
            >
              <input
                type="text"
                aria-label="Escribe tu consulta"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe tu pregunta..."
                className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-[#2563EB] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Enviar mensaje"
                className="rounded-lg bg-[#2563EB] p-2 text-white hover:bg-[#1D4ED8]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            aria-label="Abrir chat de soporte en vivo"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-4 py-3 text-xs font-extrabold text-white shadow-xl shadow-purple-700/30 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Chat en vivo</span>
          </button>
        )}
      </div>

      {/* --- MODAL 1: MI CUENTA EMPRESARIAL (FIREBASE + GOOGLE AUTH) --- */}
      {accountModalOpen && (
        <AccountModal
          user={user}
          onClose={() => setAccountModalOpen(false)}
          onUpdateUser={(updatedUser) => {
            setUser(updatedUser);
            setActiveWorkflowStep((prev) => Math.max(prev, 5));
            showToast(`Sesión activa: ${updatedUser.name}`);
          }}
          onLogout={async () => {
            await signOut(auth);
            setUser(null);
            setAccountModalOpen(false);
            showToast('Sesión cerrada correctamente');
          }}
        />
      )}

      {/* --- MODAL 2: CARRITO DE CONTRATACIÓN CON SELECTOR RÁPIDO --- */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Carrito de contratación"
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-[#2563EB]" />
                  <h2 className="text-lg font-extrabold text-[#09090B]">
                    Servicios por contratar ({cart.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Cerrar carrito"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                  <p className="text-xs font-extrabold text-[#1D4ED8]">
                    Tu carrito de contratación está vacío
                  </p>
                  <p className="text-xs text-slate-600">
                    Agrega aquí mismo uno o varios servicios de Nowports para pasar a la pasarela
                    de pago:
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[34vh] overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.uid}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#09090B]">{item.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>
                        <p className="text-sm font-extrabold text-[#1D4ED8] mt-1">
                          {formatMXN(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.uid)}
                        aria-label={`Eliminar ${item.name}`}
                        className="rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Selector rápido de servicios directamente en el carrito */}
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Agregar servicios rápidamente
                </p>
                <div className="space-y-1.5">
                  {SERVICES.map((srv) => (
                    <div
                      key={srv.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs hover:border-[#2563EB]/50"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#09090B] truncate">{srv.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {srv.demoPrice > 0 ? formatMXN(srv.demoPrice) : '$0.00 MXN (Evaluación)'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(srv)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#2563EB] hover:text-white transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Agregar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 mt-4 space-y-3">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Subtotal (MXN)</span>
                <span className="font-bold">{formatMXN(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>IVA (16%)</span>
                <span className="font-bold">{formatMXN(cartSubtotal * 0.16)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#09090B] pt-1 border-t border-slate-100">
                <span>Total estimado</span>
                <span>{formatMXN(cartSubtotal * 1.16)}</span>
              </div>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={handleProceedToCheckout}
                className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3.5 text-sm font-extrabold text-white shadow-lg disabled:opacity-40"
              >
                Proceder al pago seguro
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 3: PASARELA DE PAGO SEGURA --- */}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          user={user}
          onAddService={(srv) => handleAddToCart(srv)}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {/* --- MODAL 4: COMPROBANTE OFICIAL DE CONFIRMACIÓN --- */}
      {orderConfirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Comprobante de contratación"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                Contratación Confirmada
              </div>
              <button
                type="button"
                onClick={() => setOrderConfirmation(null)}
                aria-label="Cerrar comprobante"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#09090B]">
                ¡Orden procesada con éxito!
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Hemos enviado el comprobante oficial y la guía de rastreo al correo{' '}
                <strong>{orderConfirmation.customer.email}</strong>.
              </p>
            </div>

            <div className="rounded-xl bg-[#09090B] p-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-purple-300">
                  Folio Único de Seguimiento
                </p>
                <p className="text-xl font-mono font-extrabold text-white">
                  {orderConfirmation.folio}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const guide = orderConfirmation.folio;
                  setOrderConfirmation(null);
                  setTrackingModalOpen(true);
                  handleTrackSearch(guide);
                }}
                className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                Rastrear ahora
              </button>
            </div>

            <div className="space-y-2 border-y border-slate-200 py-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Empresa contratante:</span>
                <span className="font-bold text-[#09090B]">
                  {orderConfirmation.customer.company}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Método de pago:</span>
                <span className="font-bold text-[#09090B]">{orderConfirmation.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total pagado (IVA incluido):</span>
                <span className="font-extrabold text-[#1D4ED8]">
                  {formatMXN(orderConfirmation.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOrderConfirmation(null)}
              className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white hover:bg-slate-800"
            >
              Continuar en la tienda virtual
            </button>
          </div>
        </div>
      )}

      {/* --- MODAL 5: RASTREO DE MERCANCÍA EN TIEMPO REAL --- */}
      {trackingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rastreo de mercancía"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto"
        >
          <div className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#09090B] p-6 sm:p-8 text-white shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-purple-400">
                  Visibilidad Logística 24/7
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Rastreo de mercancía Nowports
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTrackingModalOpen(false)}
                aria-label="Cerrar rastreo"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <TrackingPanel
              trackingInput={trackingInput}
              setTrackingInput={setTrackingInput}
              trackingDB={trackingDB}
              trackedShipment={trackedShipment}
              trackingError={trackingError}
              onSearch={handleTrackSearch}
            />
          </div>
        </div>
      )}

      {/* --- MODAL 6: AVISO DE PRIVACIDAD Y TÉRMINOS --- */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Aviso de Privacidad' : 'Términos y Condiciones'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#2563EB]" />
                <h2 className="text-base font-extrabold text-[#09090B]">
                  {legalModal === 'privacy'
                    ? 'Aviso de Privacidad Integral (LFPDPPP)'
                    : 'Términos y Condiciones de Contratación (PROFECO)'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Cerrar ventana legal"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {legalModal === 'privacy'
                ? 'En cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), Nowports protege la información corporativa, fiscal (RFC) y operativa proporcionada a través de www.nowports.com bajo cifrado SSL/TLS.'
                : 'Las cotizaciones emitidas en el portal constituyen estimaciones comerciales en pesos mexicanos (MXN) sujetas a disponibilidad de espacio naviero, aéreo o terrestre, así como validación documental aduanal conforme a la normativa mercantil aplicable en México.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="w-full rounded-xl bg-[#09090B] py-2.5 text-xs font-bold text-white"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SUBCOMPONENT: ACCOUNT MODAL (FIREBASE + GOOGLE AUTH) ---
function AccountModal({ user, onClose, onUpdateUser, onLogout }) {
  const [googleLoading, setGoogleLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [form, setForm] = useState({
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
    rfc: user?.rfc || '',
  });

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      setGoogleLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      if (result?.user) {
        onUpdateUser(mapFirebaseUser(result.user));
        onClose();
      }
    } catch (err) {
      if (err.code === 'auth/popup-closed-by-user') {
        setAuthError('Cerraste la ventana de Google antes de completar el acceso.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setAuthError(
          'Activa el proveedor Google en Firebase Console (Authentication > Sign-in method > Google).'
        );
      } else if (err.code === 'auth/unauthorized-domain') {
        setAuthError(
          'Agrega este dominio en Firebase Console (Authentication > Settings > Authorized domains).'
        );
      } else {
        setAuthError(err.message || 'No se pudo iniciar sesión con Google.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSaveCorporateDetails = (e) => {
    e.preventDefault();
    const updated = {
      ...user,
      name: form.name,
      company: form.company,
      email: user?.email || form.email,
      rfc: form.rfc.toUpperCase(),
      provider: user?.provider || 'local',
    };
    if (user?.id) {
      try {
        localStorage.setItem(
          `nowports_corp_${user.id}`,
          JSON.stringify({ company: updated.company, rfc: updated.rfc })
        );
      } catch {
        // Ignorar si localStorage está bloqueado
      }
    }
    onUpdateUser(updated);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cuenta empresarial Nowports"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-7 shadow-2xl space-y-5 my-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#2563EB]" />
            <h2 className="text-lg font-extrabold text-[#09090B]">
              {user ? 'Cuenta Empresarial Activa' : 'Acceso Empresarial Nowports'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de cuenta"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        {user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-4 border border-blue-200">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={`Avatar de ${user.name}`}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[#2563EB]"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white font-extrabold">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-extrabold text-[#09090B] truncate">{user.name}</p>
                  {user.provider === 'google' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      <CheckCircle2 className="h-3 w-3" />
                      Google
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 truncate">{user.email}</p>
              </div>
            </div>

            <form onSubmit={handleSaveCorporateDetails} className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Datos fiscales para facturación y contratos
              </p>
              <div>
                <label
                  htmlFor="edit-company"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Razón social / Empresa
                </label>
                <input
                  id="edit-company"
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="edit-rfc" className="block text-xs font-bold text-slate-700 mb-1">
                  RFC empresarial
                </label>
                <input
                  id="edit-rfc"
                  type="text"
                  required
                  maxLength={13}
                  value={form.rfc}
                  onChange={(e) => setForm({ ...form, rfc: e.target.value.toUpperCase() })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono uppercase"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#2563EB] py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                Guardar datos empresariales
              </button>
            </form>

            <button
              type="button"
              onClick={onLogout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full flex items-center justify-center gap-3 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-[#09090B] shadow-sm transition hover:border-[#2563EB] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] disabled:opacity-60"
            >
              {googleLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
                  <span>Conectando con Google...</span>
                </>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Continuar con Google</span>
                </>
              )}
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 shrink text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                o registro rápido sin Google
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleSaveCorporateDetails} className="space-y-3">
              <div>
                <label htmlFor="acc-name" className="block text-xs font-bold text-slate-700 mb-1">
                  Nombre del representante
                </label>
                <input
                  id="acc-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ej. Carlos Hernández"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="acc-company"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Razón social / Empresa
                </label>
                <input
                  id="acc-company"
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Importadora del Pacífico S.A. de C.V."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="acc-email" className="block text-xs font-bold text-slate-700 mb-1">
                  Correo corporativo
                </label>
                <input
                  id="acc-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="logistica@empresa.com.mx"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="acc-rfc" className="block text-xs font-bold text-slate-700 mb-1">
                  RFC empresarial
                </label>
                <input
                  id="acc-rfc"
                  type="text"
                  required
                  maxLength={13}
                  value={form.rfc}
                  onChange={(e) => setForm({ ...form, rfc: e.target.value.toUpperCase() })}
                  placeholder="IPA2005149H8"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono uppercase"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3 text-xs font-extrabold text-white shadow-md"
              >
                Continuar con datos locales
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// --- SUBCOMPONENT: INTERACTIVE PAYMENT GATEWAY MODAL ---
function CheckoutModal({ cart, user, onAddService, onClose, onSuccess }) {
  const [method, setMethod] = useState('credit');
  const [processing, setProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(user?.name || '');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [finRfc, setFinRfc] = useState(user?.rfc || '');
  const [finCompany, setFinCompany] = useState(user?.company || '');
  const [finTerm, setFinTerm] = useState('60 días');

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  const speiClabe = '646180157042891042';
  const paymentUrl = `https://pay.nowports.com/orden/NWP-${Math.floor(100000 + Math.random() * 900000)}`;

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const detectedBrand = cardNumber.startsWith('5')
    ? 'Mastercard'
    : cardNumber.startsWith('4')
    ? 'Visa'
    : 'Tarjeta Corporativa';

  const triggerSimulatedSubmit = (methodLabel, ref) => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onSuccess({ method: methodLabel, reference: ref });
    }, 1500);
  };

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pasarela de pago segura Nowports"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-2xl overflow-hidden my-8">
        <div className="flex items-center justify-between bg-[#09090B] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-emerald-400" />
            <span className="text-xs sm:text-sm font-extrabold">
              Pasarela de Pago Segura SSL/TLS · Nowports México
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pasarela de pago"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase text-[#7C3AED]">
                Selecciona mecanismo de pago
              </span>
              <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'credit', label: 'Tarjeta Crédito', badge: 'Prioritario' },
                  { id: 'debit', label: 'Tarjeta Débito', badge: 'Prioritario' },
                  { id: 'spei', label: 'Transferencia SPEI', badge: 'Prioritario' },
                  { id: 'link', label: 'Enlace de pago' },
                  { id: 'financing', label: 'Financiamiento' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMethod(tab.id)}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      method === tab.id
                        ? 'border-[#2563EB] bg-blue-50/80 ring-2 ring-[#2563EB]/20'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-extrabold text-[#09090B]">{tab.label}</p>
                    {tab.badge && (
                      <span className="text-[10px] font-bold text-[#7C3AED]">{tab.badge}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {(method === 'credit' || method === 'debit') && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  triggerSimulatedSubmit(
                    method === 'credit' ? 'Tarjeta de Crédito' : 'Tarjeta de Débito',
                    `AUTH-${Math.floor(100000 + Math.random() * 900000)}`
                  );
                }}
                className="space-y-4"
              >
                <div className="rounded-2xl bg-gradient-to-br from-[#09090B] via-[#1D4ED8] to-[#7C3AED] p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between text-xs opacity-80">
                    <span>{method === 'credit' ? 'CRÉDITO EMPRESARIAL' : 'DÉBITO B2B'}</span>
                    <span className="font-extrabold">{detectedBrand}</span>
                  </div>
                  <p className="mt-5 font-mono text-lg sm:text-xl tracking-widest font-bold">
                    {cardNumber || '0000 0000 0000 0000'}
                  </p>
                  <div className="mt-5 flex items-end justify-between text-xs">
                    <div>
                      <p className="text-[10px] uppercase opacity-70">Titular</p>
                      <p className="font-bold uppercase">
                        {cardHolder || 'NOMBRE DEL TITULAR'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase opacity-70">Expira</p>
                      <p className="font-mono font-bold">{cardExpiry || 'MM/AA'}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="card-num"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Número de tarjeta
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      required
                      minLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4532 0151 1283 0366"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="card-holder"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Nombre del titular
                    </label>
                    <input
                      id="card-holder"
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Como aparece en el plástico"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-exp"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Expiración (MM/AA)
                    </label>
                    <input
                      id="card-exp"
                      type="text"
                      required
                      minLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      placeholder="08/29"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-cvv"
                      className="block text-xs font-bold text-slate-700 mb-1"
                    >
                      Código CVV
                    </label>
                    <input
                      id="card-cvv"
                      type="password"
                      required
                      maxLength={4}
                      minLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      placeholder="•••"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3.5 text-sm font-extrabold text-white shadow-lg disabled:opacity-60"
                >
                  {processing
                    ? 'Procesando pago seguro...'
                    : `Pagar ${formatMXN(total)} ahora`}
                </button>
              </form>
            )}

            {method === 'spei' && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="space-y-2 text-xs">
                  <p className="text-slate-500">Beneficiario</p>
                  <p className="font-extrabold text-[#09090B]">
                    Nowports Logística Digital S.A. de C.V.
                  </p>
                  <p className="text-slate-500 pt-2">Banco Receptor</p>
                  <p className="font-bold text-[#09090B]">STP (Sistema de Transferencias y Pagos)</p>
                  <p className="text-slate-500 pt-2">CLABE Interbancaria (18 dígitos)</p>
                  <div className="flex items-center justify-between rounded-xl bg-white border border-slate-300 px-3.5 py-2.5">
                    <span className="font-mono text-sm font-extrabold text-[#1D4ED8]">
                      {speiClabe}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(speiClabe)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED]"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copiada' : 'Copiar'}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={processing}
                  onClick={() =>
                    triggerSimulatedSubmit('Transferencia Bancaria SPEI', 'SPEI-9948210')
                  }
                  className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3.5 text-sm font-extrabold text-white shadow-lg"
                >
                  {processing ? 'Validando transferencia SPEI...' : 'Ya realicé mi transferencia'}
                </button>
              </div>
            )}

            {method === 'link' && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl bg-white border border-slate-300 shadow-sm">
                  <QrCode className="h-20 w-20 text-[#09090B]" aria-hidden="true" />
                </div>
                <p className="text-xs text-slate-600">
                  Comparte este enlace seguro con tu departamento de finanzas para liquidar la orden:
                </p>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-300 px-3 py-2 text-xs">
                  <span className="truncate font-mono text-[#1D4ED8]">{paymentUrl}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(paymentUrl)}
                    className="shrink-0 font-bold text-[#7C3AED]"
                  >
                    {copied ? 'Copiado' : 'Copiar URL'}
                  </button>
                </div>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() =>
                    triggerSimulatedSubmit('Enlace Electrónico de Pago', 'LINK-NWP-2026')
                  }
                  className="w-full rounded-xl bg-[#09090B] py-3 text-xs font-extrabold text-white"
                >
                  {processing ? 'Confirmando pago del enlace...' : 'Simular confirmación de enlace'}
                </button>
              </div>
            )}

            {method === 'financing' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  triggerSimulatedSubmit(
                    `Financiamiento Empresarial (${finTerm})`,
                    'CRED-NWP-8841'
                  );
                }}
                className="space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <p className="text-xs text-slate-600">
                  Pre-evaluación inmediata de línea de crédito comercial para clientes empresariales:
                </p>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Razón social
                  </label>
                  <input
                    type="text"
                    required
                    value={finCompany}
                    onChange={(e) => setFinCompany(e.target.value)}
                    placeholder="Empresa S.A. de C.V."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">RFC</label>
                    <input
                      type="text"
                      required
                      value={finRfc}
                      onChange={(e) => setFinRfc(e.target.value.toUpperCase())}
                      placeholder="EMP210101ABC"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Plazo</label>
                    <select
                      value={finTerm}
                      onChange={(e) => setFinTerm(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="30 días">30 días</option>
                      <option value="60 días">60 días</option>
                      <option value="90 días">90 días</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3 text-xs font-extrabold text-white"
                >
                  {processing ? 'Evaluando línea de crédito...' : 'Aplicar financiamiento y confirmar'}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-slate-200 p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#09090B]">
                Resumen de contratación
              </h3>
              <div className="space-y-2.5 max-h-44 overflow-y-auto">
                {cart.map((item) => (
                  <div
                    key={item.uid}
                    className="flex justify-between gap-2 text-xs border-b border-slate-200 pb-2"
                  >
                    <span className="font-semibold text-slate-800">{item.name}</span>
                    <span className="font-bold text-[#09090B]">{formatMXN(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <p className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                  Complementar orden:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SERVICES.filter((s) => s.id === 'seguro' || s.id === 'financiamiento').map(
                    (extra) => (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => onAddService(extra)}
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] hover:bg-blue-50"
                      >
                        <Plus className="h-3 w-3" />
                        {extra.name}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold">{formatMXN(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>IVA (16%)</span>
                <span className="font-bold">{formatMXN(iva)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#09090B] pt-2 border-t border-slate-300">
                <span>Total a pagar (MXN)</span>
                <span className="text-[#1D4ED8]">{formatMXN(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}