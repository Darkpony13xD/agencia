import { useState, useEffect } from "react";
import {
  Plane,
  MapPin,
  Calendar,
  Star,
  Phone,
  Mail,
  Menu,
  X,
  Check,
  Globe,
  Crown,
  Wallet,
  Compass,
  Users,
  Award,
  Heart,
  ArrowRight,
  Sparkles,
  Send,
} from "lucide-react";

type Package = {
  id: string;
  category: "internacional" | "lujo" | "economico";
  badge: string;
  badgeColor: string;
  title: string;
  destination: string;
  duration: string;
  price: number;
  originalPrice?: number;
  image: string;
  icon: typeof Globe;
  iconColor: string;
  gradient: string;
  features: string[];
  includes: string[];
  popular?: boolean;
  description: string;
};

const packages: Package[] = [
  {
    id: "int-1",
    category: "internacional",
    badge: "Internacional",
    badgeColor: "from-blue-500 to-indigo-600",
    title: "Río de Janeiro, Brasil",
    destination: "Brasil - Sudamérica",
    duration: "8 días / 7 noches",
    price: 1899,
    originalPrice: 2299,
    image: "/images/internacional.jpg",
    icon: Globe,
    iconColor: "text-blue-500",
    gradient: "from-blue-500/20 to-indigo-600/20",
    features: [
      "Vuelo directo desde CDMX",
      "Hotel 5 estrellas en Copacabana",
      "Tour al Cristo Redentor y Pão de Açúcar",
      "Excursión a Angra dos Reis",
      "Noche de samba en Lapa",
    ],
    includes: [
      "Vuelos ida y vuelta",
      "Alojamiento de lujo",
      "Desayuno buffet",
      "Traslados privados",
      "Guía turístico bilingüe",
      "Seguro de viaje",
    ],
    popular: true,
    description:
      "Vive la energía de la Cidade Maravilhosa con este paquete exclusivo a Brasil. Playas, rhythm y cultura en un solo destino.",
  },
  {
    id: "lux-1",
    category: "lujo",
    badge: "Nacional Lujo",
    badgeColor: "from-amber-500 to-orange-600",
    title: "Los Cabos, México",
    destination: "Baja California Sur",
    duration: "7 días / 6 noches",
    price: 3299,
    originalPrice: 3999,
    image: "/images/nacional-lujo.jpg",
    icon: Crown,
    iconColor: "text-amber-500",
    gradient: "from-amber-500/20 to-orange-600/20",
    features: [
      "Vuelo en clase premier",
      "Resort 5 estrellas todo incluido",
      "Suite con vista al Mar de Cortés",
      "Spa de clase mundial",
      "Cena privada en la playa",
      "Yate al atardecer",
    ],
    includes: [
      "Vuelos en clase premier",
      "Todo incluido premium",
      "Suite de lujo",
      "Spa ilimitado",
      "Actividades acuáticas",
      "Mayordomo 24/7",
    ],
    description:
      "El destino más exclusivo de México te espera. Lujo, desierto y mar se unen en Los Cabos para una experiencia inolvidable.",
  },
  {
    id: "eco-1",
    category: "economico",
    badge: "Económico",
    badgeColor: "from-emerald-500 to-teal-600",
    title: "Oaxaca, México",
    destination: "Oaxaca - Patrimonio Cultural",
    duration: "5 días / 4 noches",
    price: 599,
    image: "/images/economico-1.jpg",
    icon: Wallet,
    iconColor: "text-emerald-500",
    gradient: "from-emerald-500/20 to-teal-600/20",
    features: [
      "Vuelo directo desde CDMX",
      "Hotel boutique en el centro histórico",
      "Tour por los Pueblos Mancomunados",
      "Cata de mezcales artesanales",
      "Comida tradicional oaxaqueña",
    ],
    includes: [
      "Vuelos ida y vuelta",
      "Alojamiento céntrico",
      "Desayuno daily",
      "Traslados locales",
      "Tours incluidos",
      "Seguro de viaje",
    ],
    popular: true,
    description:
      "Descubre la riqueza cultural de Oaxaca, sus colores, sabores y tradiciones. Una experiencia auténtica mexicana.",
  },
  {
    id: "eco-2",
    category: "economico",
    badge: "Económico",
    badgeColor: "from-purple-500 to-pink-600",
    title: "Cancún, México",
    destination: "Quintana Roo - Caribe Mexicano",
    duration: "6 días / 5 noches",
    price: 749,
    image: "/images/economico-2.jpg",
    icon: Compass,
    iconColor: "text-purple-500",
    gradient: "from-purple-500/20 to-pink-600/20",
    features: [
      "Vuelo con equipaje incluido",
      "Hotel 4 estrellas frente al mar",
      "Día libre en Isla María",
      "Tour a Chichén Itzá",
      "Noche de espectáculo en el centro",
    ],
    includes: [
      "Vuelos ida y vuelta",
      "Alojamiento frente al mar",
      "Desayuno bufé",
      "Traslados aeropuerto",
      "Tour arqueológico",
      "Asistencia 24/7",
    ],
    description:
      "Sol, arena y el mar turquesa del Caribe mexicano. Vacaciones perfectas a un precio increíble.",
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState<string>("todos");
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredPackages =
    activeFilter === "todos"
      ? packages
      : packages.filter((p) => p.category === activeFilter);

  const filters = [
    { id: "todos", label: "Todos los paquetes", icon: Sparkles },
    { id: "internacional", label: "Internacional", icon: Globe },
    { id: "lujo", label: "Nacional Lujo", icon: Crown },
    { id: "economico", label: "Económicos", icon: Wallet },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 shadow-lg shadow-blue-200">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                  Skybound Travel
                </h1>
                <p className="text-xs text-slate-500">Agencia de Viajes</p>
              </div>
            </div>

            {/* Desktop menu */}
            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#inicio"
                className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                Inicio
              </a>
              <a
                href="#paquetes"
                className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                Paquetes
              </a>
              <a
                href="#destinos"
                className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                Destinos
              </a>
              <a
                href="#contacto"
                className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                Contacto
              </a>
              <button className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:scale-105 hover:shadow-xl">
                Reservar Ahora
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-slate-900" />
              ) : (
                <Menu className="h-6 w-6 text-slate-900" />
              )}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="border-t border-slate-200 bg-white py-4 md:hidden">
              <div className="flex flex-col gap-4">
                <a href="#inicio" className="text-sm font-medium text-slate-700">
                  Inicio
                </a>
                <a href="#paquetes" className="text-sm font-medium text-slate-700">
                  Paquetes
                </a>
                <a href="#destinos" className="text-sm font-medium text-slate-700">
                  Destinos
                </a>
                <a href="#contacto" className="text-sm font-medium text-slate-700">
                  Contacto
                </a>
                <button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
                  Reservar Ahora
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative overflow-hidden pt-20 sm:pt-24 lg:pt-32"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 opacity-40 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gradient-to-br from-sky-200 to-cyan-200 opacity-40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                <Sparkles className="h-4 w-4" />
                Ofertas de temporada 2024
              </div>
              <h2 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Tu próxima{" "}
                <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 bg-clip-text text-transparent">
                  aventura
                </span>{" "}
                te espera
              </h2>
              <p className="mb-8 max-w-lg text-lg leading-relaxed text-slate-600">
                Viaja por México y el mundo con los mejores precios. Paquetes
                personalizados para cada estilo y presupuesto.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#paquetes"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-blue-200 transition-all hover:scale-105 hover:shadow-2xl"
                >
                  Ver Paquetes
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50"
                >
                  <Phone className="h-5 w-5" />
                  Hablar con asesor
                </a>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
                <div>
                  <div className="text-3xl font-bold text-slate-900">12K+</div>
                  <div className="text-sm text-slate-500">Viajeros felices</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">85+</div>
                  <div className="text-sm text-slate-500">Destinos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">4.9</div>
                  <div className="text-sm text-slate-500">Valoración</div>
                </div>
              </div>
            </div>

            {/* Hero Image Grid */}
            <div className="relative animate-fade-in-up delay-200">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-3xl shadow-2xl shadow-blue-200">
                    <img
                      src="/images/internacional.jpg"
                      alt="Río de Janeiro"
                      className="h-48 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                  <div className="overflow-hidden rounded-3xl shadow-2xl shadow-emerald-200">
                    <img
                      src="/images/economico-1.jpg"
                      alt="Oaxaca"
                      className="h-64 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </div>
                <div className="mt-12 space-y-4">
                  <div className="overflow-hidden rounded-3xl shadow-2xl shadow-amber-200">
                    <img
                      src="/images/nacional-lujo.jpg"
                      alt="Los Cabos"
                      className="h-64 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                  <div className="overflow-hidden rounded-3xl shadow-2xl shadow-purple-200">
                    <img
                      src="/images/economico-2.jpg"
                      alt="Cancún"
                      className="h-48 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -left-6 top-12 animate-float rounded-2xl bg-white p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Mejor agencia
                    </div>
                    <div className="text-sm font-bold text-slate-900">México 2024</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -right-6 bottom-12 animate-float rounded-2xl bg-white p-4 shadow-2xl"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 to-rose-500">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      4.9 / 5.0
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why us section */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Globe,
                title: "Destinos únicos",
                desc: "México y el mundo a tu alcance",
                color: "from-blue-500 to-indigo-600",
              },
              {
                icon: Users,
                title: "Asesoría personal",
                desc: "Expertos disponibles 24/7",
                color: "from-emerald-500 to-teal-600",
              },
              {
                icon: Award,
                title: "Mejor precio",
                desc: "Garantizamos el mejor precio",
                color: "from-amber-500 to-orange-600",
              },
              {
                icon: Check,
                title: "Reserva segura",
                desc: "Pago 100% seguro y flexible",
                color: "from-purple-500 to-pink-600",
              },
            ].map((item, i) => (
              <div key={i} className="group text-center">
                <div
                  className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg transition-transform group-hover:scale-110`}
                >
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="paquetes" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <Sparkles className="h-4 w-4" />
              Nuestros paquetes
            </div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Encuentra tu próxima{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                aventura
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Paquetes diseñados para cada tipo de viajero
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  activeFilter === filter.id
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                }`}
              >
                <filter.icon className="h-4 w-4" />
                {filter.label}
              </button>
            ))}
          </div>

          {/* Packages Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            {filteredPackages.map((pkg, idx) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.id}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
                  style={{
                    animation: `fade-in-up 0.6s ease-out ${idx * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  {/* Image */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                    {/* Badge */}
                    <div
                      className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${pkg.badgeColor} px-3 py-1.5 text-xs font-bold text-white shadow-lg`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {pkg.badge}
                    </div>

                    {/* Popular badge */}
                    {pkg.popular && (
                      <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-amber-900 shadow-lg">
                        <Star className="h-3 w-3 fill-current" />
                        POPULAR
                      </div>
                    )}

                    {/* Title on image */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white">
                        {pkg.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-white/90">
                        <MapPin className="h-4 w-4" />
                        {pkg.destination}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="mb-4 text-sm leading-relaxed text-slate-600">
                      {pkg.description}
                    </p>

                    <div className="mb-4 flex items-center gap-2 text-sm text-slate-600">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      <span className="font-medium">{pkg.duration}</span>
                    </div>

                    {/* Features */}
                    <div className="mb-6 space-y-2">
                      {pkg.features.slice(0, 3).map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                      {pkg.features.length > 3 && (
                        <div className="text-xs font-medium text-blue-600">
                          +{pkg.features.length - 3} más...
                        </div>
                      )}
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-end justify-between border-t border-slate-100 pt-4">
                      <div>
                        {pkg.originalPrice && (
                          <div className="text-sm text-slate-400 line-through">
                            ${pkg.originalPrice.toLocaleString()} MXN
                          </div>
                        )}
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold text-slate-900">
                            ${pkg.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-slate-500">MXN/persona</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedPackage(pkg)}
                        className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${pkg.badgeColor} px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105`}
                      >
                        Ver detalles
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destinations preview */}
      <section
        id="destinos"
        className="border-t border-slate-200 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 py-20 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
              <Compass className="h-4 w-4" />
              Destinos destacados
            </div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Lugares que te robarán el corazón
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-white/70">
              Explora nuestros destinos más solicitados
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="group cursor-pointer overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h3 className="mb-1 text-lg font-bold">{pkg.title}</h3>
                  <p className="text-sm text-white/60">{pkg.destination}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                <Mail className="h-4 w-4" />
                Estamos aquí para ayudarte
              </div>
              <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                ¿Listo para tu próxima{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  aventura
                </span>
                ?
              </h2>
              <p className="mb-8 text-lg text-slate-600">
                Nuestros asesores expertos están disponibles para ayudarte a
                planificar el viaje perfecto. Sin compromiso.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500">
                      Llámanos
                    </div>
                    <div className="text-base font-bold text-slate-900">
                      800 123 4567 (México)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-600">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500">
                      Email
                    </div>
                    <div className="text-base font-bold text-slate-900">
                      hola@skyboundtravel.mx
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-500">
                      Visítanos
                    </div>
                    <div className="text-base font-bold text-slate-900">
                      Av. Presidente Masaryk 111, CDMX
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
              <h3 className="mb-6 text-2xl font-bold text-slate-900">
                Solicita más información
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="+52 55 0000 0000"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Paquete de interés
                  </label>
                  <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200">
                    <option>Selecciona un paquete</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} - ${p.price.toLocaleString()} MXN
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Mensaje
                  </label>
                  <textarea
                    placeholder="Cuéntanos sobre tu viaje ideal..."
                    rows={4}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] hover:shadow-xl"
                >
                  <Send className="h-4 w-4" />
                  Enviar solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600">
                  <Plane className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-bold">Skybound Travel</div>
                  <div className="text-xs text-white/60">Desde 2010</div>
                </div>
              </div>
              <p className="text-sm text-white/60">
                Tu agencia de viajes de confianza en México. Creamos experiencias
                inolvidables.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-bold">Paquetes</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Internacional</li>
                <li>Nacional Lujo</li>
                <li>Económico</li>
                <li>Personalizados</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-bold">Empresa</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Sobre nosotros</li>
                <li>Equipo</li>
                <li>Trabaja con nosotros</li>
                <li>Blog</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-bold">Legal</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Términos y condiciones</li>
                <li>Política de privacidad</li>
                <li>Política de cookies</li>
                <li>Contacto</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/60">
            © 2024 Skybound Travel. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Modal */}
      {selectedPackage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-transform hover:scale-110"
            >
              <X className="h-5 w-5 text-slate-700" />
            </button>

            <div className="relative h-72 overflow-hidden">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div
                  className={`mb-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${selectedPackage.badgeColor} px-3 py-1 text-xs font-bold text-white`}
                >
                  {selectedPackage.badge}
                </div>
                <h2 className="text-3xl font-bold text-white">
                  {selectedPackage.title}
                </h2>
                <div className="mt-1 flex items-center gap-2 text-white/90">
                  <MapPin className="h-4 w-4" />
                  {selectedPackage.destination}
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <Calendar className="mb-1 h-5 w-5 text-blue-500" />
                  <div className="text-xs text-slate-500">Duración</div>
                  <div className="text-sm font-bold text-slate-900">
                    {selectedPackage.duration}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <Users className="mb-1 h-5 w-5 text-blue-500" />
                  <div className="text-xs text-slate-500">Para</div>
                  <div className="text-sm font-bold text-slate-900">
                    Todo público
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <Award className="mb-1 h-5 w-5 text-blue-500" />
                  <div className="text-xs text-slate-500">Categoría</div>
                  <div className="text-sm font-bold text-slate-900 capitalize">
                    {selectedPackage.category}
                  </div>
                </div>
              </div>

              <p className="mb-6 text-slate-700">{selectedPackage.description}</p>

              <h3 className="mb-3 text-lg font-bold text-slate-900">
                Experiencias incluidas
              </h3>
              <div className="mb-6 space-y-2">
                {selectedPackage.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100">
                      <Check className="h-3 w-3 text-emerald-600" />
                    </div>
                    <span className="text-sm text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 text-lg font-bold text-slate-900">
                El precio incluye
              </h3>
              <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selectedPackage.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-end justify-between rounded-2xl bg-gradient-to-r from-slate-50 to-blue-50 p-6">
                <div>
                  {selectedPackage.originalPrice && (
                    <div className="text-sm text-slate-400 line-through">
                      ${selectedPackage.originalPrice.toLocaleString()} MXN
                    </div>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">
                      ${selectedPackage.price.toLocaleString()}
                    </span>
                    <span className="text-slate-500">MXN/persona</span>
                  </div>
                </div>
                <button
                  className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${selectedPackage.badgeColor} px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105`}
                >
                  Reservar ahora
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
