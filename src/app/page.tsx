"use client";

import { useState, useEffect, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bug,
  Check,
  CheckCircle,
  ChevronDown,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Home as HomeIcon,
  Leaf,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  QuoteMark,
  Send,
  ShieldCheck,
  Sparkle,
  SprayBottle,
  Star,
  WhatsApp,
} from "@/components/icons";
import { defaultProjects, type Project } from "@/lib/project-types";

const PHONE_NUMBER = "+2348149782306";
const WHATSAPP_URL = "https://wa.me/2348149782306";

const cleaningServices = [
  "Regular home cleaning",
  "Deep cleaning",
  "Move-in / move-out cleaning",
  "Post-construction cleaning",
  "Office & commercial cleaning",
  "Short-let turnaround",
  "Sofa, carpet & mattress cleaning",
  "Post-event cleaning",
];

const pestServices = [
  "General fumigation",
  "Mosquito control",
  "Rodent control",
  "Termite treatment",
  "Bed bug treatment",
  "Estate mosquito fogging",
  "Food-premises pest programmes",
  "Quarterly maintenance plans",
];

const allServices = [...cleaningServices, ...pestServices];

const heroSlides = [
  {
    image: "/images/cleaner.webp",
    badge: "Serving Lagos · RC 9944776",
    title: (
      <>
        Cleaning &amp;{" "}
        <span className="whitespace-nowrap text-yellow-accent">pest control</span> in Lagos
      </>
    ),
    description:
      "Trusted by homes and businesses across Lagos. Safe, reliable and affordable services delivered by certified professionals.",
  },
  {
    image: "/images/deep-clean.webp",
    badge: "The Touchpoint standard",
    title: (
      <>
        We sweat the <span className="text-yellow-accent">details</span>, so you don&apos;t have to.
      </>
    ),
    description:
      "Deep cleaning, post-construction clean-ups and pest control — delivered by a trained team with professional-grade equipment and NAFDAC-approved products.",
  },
];

const trustItems = [
  { icon: BadgeCheck, label: "RC 9944776", caption: "Registered company" },
  { icon: GraduationCap, label: "PECAN Trained", caption: "Certified specialists" },
  { icon: ShieldCheck, label: "EHCON Compliant", caption: "Industry standards" },
  { icon: Star, label: "Trusted in Lagos", caption: "Homes & businesses" },
];

const steps = [
  {
    number: "01",
    icon: Send,
    title: "Request a quote",
    text: "Tell us about your space with our short form, or simply call us.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Get a fixed price",
    text: "We assess the job and send a clear written quote with no hidden fees.",
  },
  {
    number: "03",
    icon: Sparkle,
    title: "We clean & protect",
    text: "Our team arrives on time, works thoroughly and leaves you spotless.",
  },
];

const areas = [
  "Lekki",
  "Victoria Island",
  "Ikoyi",
  "Ikeja",
  "Yaba",
  "Surulere",
  "Ajah",
  "Ikorodu",
  "Agege",
  "Ogba",
  "Magodo",
  "Maryland",
];

const credentials = [
  { icon: BadgeCheck, title: "RC 9944776", text: "Registered with the Corporate Affairs Commission" },
  { icon: GraduationCap, title: "PECAN", text: "Trained pest control professionals" },
  { icon: ShieldCheck, title: "EHCON", text: "Compliant with environmental health standards" },
  { icon: Leaf, title: "NAFDAC", text: "Approved products for every job" },
];

const cleanlinessPillars = [
  {
    icon: Leaf,
    title: "Remove food and water",
    text: "Crumbs, grease and leaking taps are an open invitation to pests. A quick wipe-down removes what they came for.",
  },
  {
    icon: ShieldCheck,
    title: "Remove hiding places",
    text: "Clutter, cardboard stacks and overgrown grass give pests shelter. Clearing them makes your space far less welcoming.",
  },
  {
    icon: BadgeCheck,
    title: "Spot problems early",
    text: "Regular cleaning lets you notice droppings, eggs and damage before a small issue becomes an infestation.",
  },
];

const commonPests = [
  {
    name: "Cockroaches",
    tagline: "Kitchens, bathrooms and drains",
    detail: "They thrive in warm, damp spaces and can carry bacteria onto food surfaces and utensils. A small sighting often means a much larger nest hidden behind cabinets or drains.",
    attracted: "Grease, crumbs, uncovered food and standing water.",
    signs: "Droppings that look like coffee grounds, musty smell, egg cases in dark corners.",
    prevention: "Wipe surfaces nightly, seal food, fix leaky pipes and seal gaps around pipes.",
  },
  {
    name: "Mosquitoes",
    tagline: "Standing water and overgrown yards",
    detail: "A single bucket, discarded tyre or blocked gutter can breed hundreds of mosquitoes in a week. They are most active at dawn and dusk.",
    attracted: "Stagnant water, long grass and uncovered water tanks.",
    signs: "Bites, whining near ears at night and larvae in standing water.",
    prevention: "Empty containers weekly, cover tanks, clear gutters and trim vegetation.",
  },
  {
    name: "Rodents",
    tagline: "Stores, kitchens and ceiling spaces",
    detail: "Rats and mice gnaw through wiring and packaging, contaminate food with droppings and can cause electrical faults.",
    attracted: "Exposed food, clutter, rubbish and small entry gaps.",
    signs: "Gnaw marks, droppings, scratching sounds in ceilings at night.",
    prevention: "Use sealed bins, store food properly, block holes and clear clutter.",
  },
  {
    name: "Bed bugs",
    tagline: "Bedrooms, hotels and short-lets",
    detail: "They hitchhike on luggage and second-hand furniture, then hide in mattress seams and bed frames. They can survive for months without feeding.",
    attracted: "Clutter and undisturbed sleeping areas.",
    signs: "Itchy bite lines, tiny blood spots on bedding and pale shed skins.",
    prevention: "Inspect luggage, wash bedding hot, vacuum seams and reduce clutter.",
  },
  {
    name: "Termites",
    tagline: "Wooden frames and damp walls",
    detail: "Termites eat timber from the inside out, often causing expensive structural damage before they are ever seen. Mud tubes on walls are a classic sign.",
    attracted: "Damp wood, cardboard and soil-to-wood contact.",
    signs: "Mud tubes, hollow-sounding wood, peeling paint and swarmers after rain.",
    prevention: "Fix leaks, keep wood dry, store cardboard off the floor and inspect frames.",
  },
  {
    name: "Flies",
    tagline: "Bins, drains and food areas",
    detail: "Flies move quickly between waste and food, spreading bacteria with every landing. A fly problem usually points to a sanitation issue nearby.",
    attracted: "Rotting food, open bins and dirty drains.",
    signs: "Clusters around bins, maggots in drains and constant activity near food.",
    prevention: "Empty and wash bins, clean drains and keep food covered.",
  },
  {
    name: "Ants",
    tagline: "Kitchens, pantries and wall voids",
    detail: "Ants follow scent trails to food and can nest inside walls. Some species bite or sting and contaminate stored products.",
    attracted: "Sugar, crumbs, grease and tiny cracks in walls.",
    signs: "Visible trails, small soil mounds and winged ants indoors.",
    prevention: "Wipe trails away, store food tightly and seal cracks and window gaps.",
  },
  {
    name: "Pantry pests",
    tagline: "Flour, rice, grains and spices",
    detail: "Weevils and flour beetles contaminate dry goods. They often arrive already inside packaged food from the market or store.",
    attracted: "Opened grains, flour and poorly sealed containers.",
    signs: "Tiny beetles in food, webbing and powdery residue in containers.",
    prevention: "Use airtight containers, check dates and discard infested stock.",
  },
];

const pestRisks = [
  {
    icon: ShieldCheck,
    title: "Health risks",
    text: "Cockroaches, flies and rodents spread bacteria that can cause food poisoning, allergies and skin infections.",
  },
  {
    icon: HomeIcon,
    title: "Property damage",
    text: "Termites destroy timber, rodents chew wiring and pests stain walls, ceilings and stored goods.",
  },
  {
    icon: Star,
    title: "Reputation risk",
    text: "For restaurants, offices and short-lets, one pest sighting can cost customers and damage reviews.",
  },
];

const cleaningRoutine = [
  {
    label: "Daily",
    icon: Clock,
    items: ["Wipe kitchen counters and spills", "Empty bins and close lids", "Store food away", "Quick check under sinks"],
  },
  {
    label: "Weekly",
    icon: SprayBottle,
    items: ["Vacuum and mop floors", "Clean drains and bathrooms", "Wash bedding and towels", "Empty flower-pot saucers"],
  },
  {
    label: "Monthly",
    icon: ClipboardCheck,
    items: ["Clear gutters and drains", "Inspect wood and walls", "Declutter storage areas", "Check water tanks and covers"],
  },
];

const lagosTips = [
  "Rainy season means more mosquitoes — empty standing water after every downpour.",
  "Water storage during supply shortages should always be in covered containers.",
  "Short-lets need a deep clean and bedding change between every guest.",
  "Markets and street-food areas need sealed waste bins and frequent drain cleaning.",
];

const warningSigns = [
  "You see pests during the day, not just at night",
  "Droppings, egg cases or mud tubes keep reappearing",
  "You hear scratching in ceilings or walls",
  "Bites or skin reactions affect several people",
  "DIY cleaning and sprays stop working",
];

const serviceLabels: Record<string, string> = {
  cleaning: "Cleaning Service",
  pest: "Pest Control / Fumigation",
  both: "Cleaning & Pest Control",
};

const preferredTimeLabels: Record<string, string> = {
  morning: "Morning (8am – 12pm)",
  afternoon: "Afternoon (12pm – 4pm)",
  flexible: "Flexible",
  urgent: "Urgent / ASAP",
};

const inputClass =
  "w-full rounded-xl border border-deep-green/15 bg-[#fbfdf9] px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-leaf-green focus:bg-white focus:ring-4 focus:ring-leaf-green/15";

type FieldProps = {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
};

function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  errorId,
  className = "",
  children,
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-bold uppercase tracking-wide text-deep-green"
      >
        {label}
        {required && <span className="ml-1 text-[#c28600]">*</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-green-ink ${className}`}>
      <span className="h-px w-6 bg-leaf-green/60" />
      {children}
    </span>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [results, setResults] = useState<Project[]>(defaultProjects);
  const [activeResult, setActiveResult] = useState(0);
  const [showAfter, setShowAfter] = useState(true);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHeroManuallyPaused, setIsHeroManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [heroCycle, setHeroCycle] = useState(0);
  const [formData, setFormData] = useState({
    service: "",
    propertyType: "",
    size: "",
    area: "",
    preferredWindow: "",
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");
  const [phoneError, setPhoneError] = useState("");
  const [formError, setFormError] = useState("");

  const isHeroPaused = isHeroHovered || isHeroManuallyPaused;

  // Respect the visitor's motion preference for the auto-rotating hero.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(query.matches);
    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  // Load the client's before & after projects, falling back to the built-in set.
  useEffect(() => {
    let cancelled = false;

    fetch("/api/projects")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { configured?: boolean; projects?: Project[] } | null) => {
        if (cancelled || !data?.configured) return;
        setResults(data.projects ?? []);
        setActiveResult(0);
        setShowAfter(true);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-rotate the hero, pausing on hover, focus or manual pause.
  useEffect(() => {
    if (prefersReducedMotion || isHeroPaused) return;
    const interval = window.setInterval(() => {
      setCurrentHeroSlide((previous) => (previous + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, isHeroPaused, heroCycle]);

  const goToHeroSlide = (index: number) => {
    setCurrentHeroSlide(index);
    setHeroCycle((cycle) => cycle + 1);
  };

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const update = (key: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [key]: value }));
    if (formError) setFormError("");
  };

  const chooseService = (service: string) => {
    update("service", service);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const requiredFields = [
      { id: "service", value: formData.service },
      { id: "property-type", value: formData.propertyType },
      { id: "size", value: formData.size },
      { id: "area", value: formData.area },
      { id: "name", value: formData.name },
      { id: "phone", value: formData.phone },
    ];
    const firstMissing = requiredFields.find((field) => !field.value.trim());
    if (firstMissing) {
      setFormError("Please fill in all required fields marked with *.");
      document.getElementById(firstMissing.id)?.focus();
      return;
    }
    setFormError("");

    const cleanedPhone = formData.phone.replace(/[\s()-]/g, "");
    const phoneRegex = /^(\+234|0)?[789][01]\d{8}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      setPhoneError("Enter a valid Nigerian number, e.g. 08123456789 or +2348123456789.");
      document.getElementById("phone")?.focus();
      return;
    }
    setPhoneError("");
    setIsSubmitting(true);

    const whatsappMessage = encodeURIComponent(
      `NEW LEAD - Touchpoint Cleaning Hub\n\nService: ${serviceLabels[formData.service] ?? formData.service}\nProperty Type: ${formData.propertyType}\nSize: ${formData.size}\nArea: ${formData.area}\nPreferred Time: ${preferredTimeLabels[formData.preferredWindow] ?? "Flexible"}\n\nName: ${formData.name}\nPhone: ${formData.phone}\nMessage: ${formData.message || "—"}`,
    );

    window.open(`${WHATSAPP_URL}?text=${whatsappMessage}`, "_blank", "noopener,noreferrer");

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        service: "",
        propertyType: "",
        size: "",
        area: "",
        preferredWindow: "",
        name: "",
        phone: "",
        message: "",
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="site-header sticky top-0 z-50 border-b border-deep-green/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center" aria-label="Touchpoint Cleaning Hub home">
            {/* Logo extracted from the brand business card */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="The Touchpoint Cleaning Hub Ltd"
              className="h-11 w-auto sm:h-12"
            />
          </a>

          <nav className="hidden items-center gap-5 text-sm font-medium text-deep-green/80 lg:flex xl:gap-7" aria-label="Primary navigation">
            <a href="#services" className="transition hover:text-green-ink">Services</a>
            <a href="#results" className="transition hover:text-green-ink">Results</a>
            <a href="#how-it-works" className="transition hover:text-green-ink">How it works</a>
            <a href="#pest-guide" className="transition hover:text-green-ink">Pest guide</a>
            <a href="#areas" className="transition hover:text-green-ink">Areas</a>
            <a href="#about" className="transition hover:text-green-ink">About</a>
            <a href="#contact" className="transition hover:text-green-ink">Contact</a>
          </nav>

          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-deep-green/10 text-deep-green transition hover:bg-mint lg:hidden"
            aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <a
            href="#quote"
            className="hidden items-center gap-2 rounded-full bg-yellow-accent px-4 py-2.5 text-xs font-bold text-deep-green shadow-sm transition hover:bg-[#ffdc55] sm:inline-flex sm:text-sm"
          >
            Get a Quote
            <ArrowUpRight className="hidden h-4 w-4 sm:block" />
          </a>
        </div>

        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-navigation lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
              {[
                ["Services", "#services"],
                ["Results", "#results"],
                ["How it works", "#how-it-works"],
                ["Pest guide", "#pest-guide"],
                ["Areas", "#areas"],
                ["About", "#about"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mobile-navigation-link"
                >
                  {label}
                  <ArrowUpRight className="h-4 w-4 text-deep-green/45" />
                </a>
              ))}
              <a
                href="#quote"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-yellow-accent px-4 py-3 text-sm font-bold text-deep-green"
              >
                Get a quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Hero — carousel with auto-rotating slides */}
      <section
        id="top"
        aria-roledescription="carousel"
        aria-label="Touchpoint highlights"
        className="hero relative isolate overflow-hidden bg-forest"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        onFocus={() => setIsHeroHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsHeroHovered(false);
          }
        }}
      >
        <div className="absolute inset-0 -z-20">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt=""
              aria-hidden="true"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-all duration-1000 ease-out sm:object-[60%_center] ${
                index === currentHeroSlide ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#03251f]/95 via-[#03251f]/60 to-[#03251f]/30"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest/25 sm:bg-transparent" />

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div key={currentHeroSlide} aria-live={isHeroPaused ? "polite" : "off"}>
              <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur sm:px-4 sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-yellow-accent" />
                {heroSlides[currentHeroSlide].badge}
              </span>

              <h1 className="animate-rise anim-1 mt-5 text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-sm sm:mt-6 sm:text-[clamp(2.5rem,5vw,4rem)] sm:leading-[1.08]">
                {heroSlides[currentHeroSlide].title}
              </h1>

              <p className="animate-rise anim-2 mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base lg:text-lg">
                {heroSlides[currentHeroSlide].description}
              </p>

              <div className="animate-rise anim-3 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a
                  href="#quote"
                  className="btn-primary group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white sm:px-7 sm:py-4 sm:text-base"
                >
                  Get a free quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white sm:px-7 sm:py-4 sm:text-base"
                >
                  <Phone className="h-4 w-4" />
                  Call now
                </a>
              </div>

              <p className="animate-rise anim-3 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-white/85 sm:mt-6 sm:gap-x-5">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-yellow-accent sm:h-4 sm:w-4" />
                  Free, no-obligation quotes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-yellow-accent sm:h-4 sm:w-4" />
                  Response within 30 minutes
                </span>
              </p>
            </div>

            {/* Carousel controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1" role="group" aria-label="Choose a hero slide">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => goToHeroSlide(index)}
                    aria-label={`Show slide ${index + 1} of ${heroSlides.length}`}
                    aria-current={index === currentHeroSlide ? "true" : undefined}
                    className="group grid h-8 w-8 place-items-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        index === currentHeroSlide
                          ? "w-7 bg-yellow-accent"
                          : "w-2 bg-white/40 group-hover:bg-white/70"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-semibold tracking-[0.18em] text-white/55">
                {String(currentHeroSlide + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => {
                    if (isHeroManuallyPaused) {
                      setIsHeroManuallyPaused(false);
                      setIsHeroHovered(false);
                    } else {
                      setIsHeroManuallyPaused(true);
                    }
                  }}
                  aria-pressed={isHeroManuallyPaused}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  {isHeroManuallyPaused ? (
                    <Play className="h-3 w-3" />
                  ) : (
                    <Pause className="h-3 w-3" />
                  )}
                  {isHeroManuallyPaused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <section aria-label="Services at a glance" className="overflow-hidden border-b border-deep-green/10 bg-white py-5">
        <div className="relative">
          <div aria-hidden="true" className="marquee-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div aria-hidden="true" className="marquee-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="marquee-track animate-scroll flex w-max items-center" aria-hidden="true">
            {[0, 1].map((group) => (
              <div key={group} className="marquee-group flex shrink-0 items-center">
                {allServices.map((service) => (
                  <span key={`${group}-${service}`} className="flex items-center">
                    <span className="whitespace-nowrap px-5 text-sm font-semibold text-deep-green">{service}</span>
                    <span className="h-1 w-1 shrink-0 rounded-full bg-yellow-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="sr-only">Services include {allServices.join(", ")}.</p>
      </section>

      {/* Trust strip */}
      <section className="border-b border-deep-green/10 bg-gradient-to-b from-white to-mint">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
          {trustItems.map((item) => {
            const TrustIcon = item.icon;
            return (
              <div key={item.label} className="group flex items-center justify-center gap-4 px-3 text-center md:border-r md:border-deep-green/10 md:last:border-r-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-pale-lime to-leaf-green/20 text-deep-green shadow-md transition group-hover:-translate-y-0.5 group-hover:shadow-lg">
                  <TrustIcon className="h-6 w-6" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-bold text-deep-green">{item.label}</span>
                  <span className="block text-xs text-slate-500">{item.caption}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-gradient-to-b from-white via-mint/40 to-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              Services built around your space
            </h2>
            <p className="mt-4 text-slate-600">
              From a quick refresh to a full deep clean or a complete pest treatment, we
              tailor every job to your property.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal className="reveal-left group glass-card relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-300 sm:p-9">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 z-0 text-[7rem] font-extrabold leading-none text-deep-green/5"
              >
                01
              </span>
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-pale-lime text-deep-green transition group-hover:bg-green-ink group-hover:text-white">
                    <SprayBottle className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-deep-green shadow-sm">
                    Homes &amp; offices
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-deep-green">
                  Cleaning Services
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  A spotless space, handled with care and attention to detail.
                </p>
                <ul className="mt-6 grid flex-1 gap-3 sm:grid-cols-2">
                  {cleaningServices.map((service) => (
                    <li key={service} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                      {service}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => chooseService("cleaning")}
                  className="mt-8 inline-flex items-center gap-2 self-start rounded-full border border-deep-green/15 bg-white px-5 py-2.5 text-sm font-bold text-deep-green shadow-sm transition hover:border-deep-green hover:bg-deep-green hover:text-white"
                >
                  Request a cleaning quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>

            <Reveal className="reveal-right group glass-card relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-300 sm:p-9">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 z-0 text-[7rem] font-extrabold leading-none text-deep-green/5"
              >
                02
              </span>
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-pale-lime text-deep-green transition group-hover:bg-green-ink group-hover:text-white">
                    <Bug className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-deep-green shadow-sm">
                    Safe &amp; effective
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-deep-green">
                  Pest Control Services
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Targeted treatments that protect your family, pets and property.
                </p>
                <ul className="mt-6 grid flex-1 gap-3 sm:grid-cols-2">
                  {pestServices.map((service) => (
                    <li key={service} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                      {service}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => chooseService("pest")}
                  className="mt-8 inline-flex items-center gap-2 self-start rounded-full border border-deep-green/15 bg-white px-5 py-2.5 text-sm font-bold text-deep-green shadow-sm transition hover:border-deep-green hover:bg-deep-green hover:text-white"
                >
                  Request a pest control quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Before & after results */}
      {results.length > 0 && (
      <section id="results" className="relative scroll-mt-24 overflow-hidden bg-forest py-20 text-white sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-leaf-green/15 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-yellow-accent/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-accent">
              <span className="h-px w-6 bg-yellow-accent/70" />
              Before &amp; after
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real spaces, real results
            </h2>
            <p className="mt-4 text-pale-lime/75">
              No filters and no stock photos — just a few of the spaces we&apos;ve cleaned
              across Lagos. Switch between Before and After to compare.
            </p>
          </Reveal>

          <div
            className="mb-5 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 lg:hidden"
            role="group"
            aria-label="Choose a result to compare"
          >
            {results.map((result, index) => (
              <button
                key={result.id}
                type="button"
                onClick={() => {
                  setActiveResult(index);
                  setShowAfter(true);
                }}
                aria-pressed={index === activeResult}
                className={`min-w-[170px] snap-start rounded-xl border px-3 py-2.5 text-left transition ${
                  index === activeResult
                    ? "border-pale-lime bg-pale-lime text-deep-green"
                    : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                <span className="block truncate text-xs font-bold">{result.title}</span>
                <span className={`mt-0.5 block text-[10px] ${index === activeResult ? "text-deep-green/65" : "text-white/60"}`}>
                  {result.tag} · {result.location}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-6 lg:mt-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <Reveal className="reveal-scale overflow-hidden rounded-[1.75rem] border border-white/15 bg-deep-green shadow-2xl shadow-black/30">
              <div className="relative aspect-[4/3] bg-deep-green md:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={showAfter ? results[activeResult].after : results[activeResult].before}
                  alt={`${showAfter ? "After" : "Before"}: ${results[activeResult].title}`}
                  className="absolute inset-0 h-full w-full object-contain"
                />
                <span className="absolute left-3 top-3 rounded-full bg-forest/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {results[activeResult].tag}
                </span>
                <div
                  role="group"
                  aria-label="Compare before and after"
                  className="absolute right-3 top-3 flex rounded-full bg-forest/90 p-1 shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setShowAfter(false)}
                    aria-pressed={!showAfter}
                    className={`min-h-10 rounded-full px-3 text-[11px] font-bold uppercase tracking-wider transition ${
                      showAfter ? "text-white/75" : "bg-white text-deep-green"
                    }`}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAfter(true)}
                    aria-pressed={showAfter}
                    className={`min-h-10 rounded-full px-3 text-[11px] font-bold uppercase tracking-wider transition ${
                      showAfter ? "bg-white text-deep-green" : "text-white/75"
                    }`}
                  >
                    After
                  </button>
                </div>
              </div>

              <div className="bg-deep-green p-4 md:hidden">
                <p className="text-base font-extrabold text-white">{results[activeResult].title}</p>
                <p className="mt-1 text-xs leading-relaxed text-pale-lime/80">{results[activeResult].note}</p>
              </div>

              <div className="relative hidden aspect-[4/3] bg-mint md:block">
                {results.map((result, index) =>
                  index === activeResult ? (
                    <div key={result.id} className="absolute inset-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={showAfter ? result.after : result.before}
                        alt={`${showAfter ? "After" : "Before"}: ${result.title}`}
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    </div>
                  ) : null,
                )}

                <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur sm:left-4 sm:top-4">
                  {results[activeResult].tag}
                </span>

                <div
                  role="group"
                  aria-label="Compare before and after"
                  className="absolute right-3 top-3 flex rounded-full bg-black/55 p-1 backdrop-blur sm:right-4 sm:top-4"
                >
                  <button
                    type="button"
                    onClick={() => setShowAfter(false)}
                    aria-pressed={!showAfter}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                      showAfter ? "text-white/75 hover:text-white" : "bg-white text-deep-green"
                    }`}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAfter(true)}
                    aria-pressed={showAfter}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                      showAfter ? "bg-white text-deep-green" : "text-white/75 hover:text-white"
                    }`}
                  >
                    After
                  </button>
                </div>

                <div
                  aria-live="polite"
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-20 sm:p-6 sm:pt-24"
                >
                  <p className="text-lg font-extrabold sm:text-xl">{results[activeResult].title}</p>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                    {results[activeResult].note}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="flex flex-col gap-4">
              <div className="hidden rounded-[1.5rem] border border-deep-green/10 bg-white p-3 shadow-xl shadow-black/20 lg:block">
                <div
                  role="group"
                  aria-label="Select a project"
                  className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
                >
                  {results.map((result, index) => (
                    <button
                      key={result.id}
                      type="button"
                      onClick={() => {
                        setActiveResult(index);
                        setShowAfter(true);
                      }}
                      aria-pressed={index === activeResult}
                      className={`flex min-w-[210px] shrink-0 items-center gap-3 rounded-xl p-2.5 text-left transition lg:min-w-0 lg:w-full ${
                        index === activeResult ? "bg-pale-lime" : "hover:bg-mint"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={result.thumb}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 rounded-lg object-cover lg:h-14 lg:w-16"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-deep-green">
                          {result.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {result.tag} · {result.location}
                        </span>
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition ${
                          index === activeResult ? "text-green-ink" : "text-deep-green/30"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/15 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/team/equipment.webp"
                    alt="Professional STIHL fogging equipment"
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">Professional-grade equipment</p>
                    <p className="mt-1 text-xs leading-relaxed text-pale-lime/75">
                      STIHL foggers and NAFDAC-approved products on every job.
                    </p>
                  </div>
                </div>
                <a
                  href="#quote"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-accent px-5 py-3 text-sm font-bold text-forest transition hover:bg-[#ffdc55]"
                >
                  Get a free quote
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      )}

      {/* How it works */}
      <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-mint py-20 sm:py-24">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Simple process</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-slate-600">Three easy steps from first contact to a spotless space.</p>
          </Reveal>

          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            <div aria-hidden="true" className="absolute left-[18%] right-[18%] top-9 hidden border-t-2 border-dashed border-leaf-green/30 md:block" />
            {steps.map((step) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.number} className="relative text-center">
                  <div className="relative mx-auto grid h-18 w-18 place-items-center rounded-2xl border border-leaf-green/20 bg-white text-deep-green shadow-sm">
                    <StepIcon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-deep-green text-[11px] font-bold text-white">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-extrabold text-deep-green">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{step.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pest education */}
      <section id="pest-guide" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>Pest awareness</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              A clean space is your first line of defence
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Pests don&apos;t just appear — they come looking for food, water and shelter.
              Everyday cleaning removes all three. Here&apos;s what to know before you need a treatment.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <h3 className="text-lg font-extrabold text-deep-green">Why it matters</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {pestRisks.map((risk) => {
                const RiskIcon = risk.icon;
                return (
                  <div key={risk.title} className="rounded-2xl border border-deep-green/10 bg-mint p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-deep-green shadow-sm">
                      <RiskIcon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 text-sm font-extrabold text-deep-green">{risk.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{risk.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal className="space-y-4">
              {cleanlinessPillars.map((pillar) => {
                const PillarIcon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex gap-4 rounded-2xl border border-deep-green/10 bg-[#fbfdf9] p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pale-lime text-deep-green">
                      <PillarIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-deep-green">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                    </div>
                  </div>
                );
              })}
            </Reveal>

            <Reveal>
              <h3 className="text-lg font-extrabold text-deep-green">Common pests in Lagos</h3>
              <p className="mt-1 text-xs text-slate-500">
                Tap a pest to see the signs, what attracts it and how to prevent it.
              </p>
              <div className="mt-4 divide-y divide-deep-green/10 overflow-hidden rounded-2xl border border-deep-green/10 bg-[#fbfdf9]">
                {commonPests.map((pest) => (
                  <details key={pest.name} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span className="flex items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pale-lime text-deep-green">
                          <Bug className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-deep-green">{pest.name}</span>
                          <span className="block text-xs text-slate-500">{pest.tagline}</span>
                        </span>
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-deep-green/50 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="mt-4 space-y-1.5 pl-[52px] text-sm leading-relaxed text-slate-600">
                      <p>{pest.detail}</p>
                      <p>
                        <span className="font-bold text-deep-green">Signs to look for: </span>
                        {pest.signs}
                      </p>
                      <p>
                        <span className="font-bold text-deep-green">What attracts them: </span>
                        {pest.attracted}
                      </p>
                      <p>
                        <span className="font-bold text-deep-green">How to prevent it: </span>
                        {pest.prevention}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <Eyebrow>Simple routine</Eyebrow>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-deep-green sm:text-3xl">
              A cleaning routine that keeps pests away
            </h3>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {cleaningRoutine.map((routine) => {
                const RoutineIcon = routine.icon;
                return (
                  <div key={routine.label} className="rounded-2xl border border-deep-green/10 bg-[#fbfdf9] p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-deep-green text-white">
                        <RoutineIcon className="h-5 w-5" />
                      </span>
                      <h4 className="text-base font-extrabold text-deep-green">{routine.label}</h4>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {routine.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-deep-green/10 bg-pale-lime p-6 sm:p-7">
              <h3 className="text-lg font-extrabold text-deep-green">Lagos-specific tips</h3>
              <p className="mt-1 text-xs text-slate-600">
                Local conditions change the pest pressure around your property.
              </p>
              <ul className="mt-5 space-y-3">
                {lagosTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                    {tip}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-2xl border border-deep-green/10 bg-[#fbfdf9] p-6 sm:p-7">
              <h3 className="text-lg font-extrabold text-deep-green">When to call a professional</h3>
              <p className="mt-1 text-xs text-slate-500">
                If you notice any of these, cleaning alone is no longer enough.
              </p>
              <ul className="mt-5 space-y-3">
                {warningSigns.map((sign) => (
                  <li key={sign} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                    {sign}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-deep-green/10 bg-white p-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-slate-700">
              <span className="font-bold text-deep-green">Already seeing pests?</span> Cleaning helps
              prevent them, but an active infestation needs a safe, targeted treatment.
            </p>
            <a
              href="#quote"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-deep-green px-6 py-3 text-sm font-bold text-white transition hover:bg-green-ink"
            >
              Book a treatment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Quote form */}
        <section id="quote" className="scroll-mt-24 gradient-bg py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Get started</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              Tell us about your space.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Fill in a few details and we&apos;ll come back with a clear, no-obligation quote.
              Prefer to talk? Give us a call instead.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pale-lime text-deep-green">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Quick response</p>
                  <p className="text-xs text-slate-600">Within 30 minutes during business hours.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pale-lime text-deep-green">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Honest pricing</p>
                  <p className="text-xs text-slate-600">A written quote with no hidden fees.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pale-lime text-deep-green">
                  <WhatsApp className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Chat with us</p>
                  <p className="text-xs text-slate-600">Your request goes straight to our WhatsApp.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-pale-lime p-5">
              <p className="text-sm font-semibold text-deep-green">
                Need something urgent?
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Call or WhatsApp us now and we&apos;ll do our best to fit you in.
              </p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-deep-green hover:text-green-ink"
              >
                <Phone className="h-3.5 w-3.5" />
                +234 814 978 2306
              </a>
            </div>
          </Reveal>

          <Reveal>
            {submitStatus === "success" ? (
              <div role="status" className="glass-card flex h-full flex-col items-center justify-center rounded-[1.75rem] p-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-pale-lime to-leaf-green/20 text-deep-green shadow-lg">
                  <CheckCircle className="h-8 w-8" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-deep-green">Request sent!</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600">
                  Thank you. Your quote request has been prepared in WhatsApp — send the
                  message there and we&apos;ll get right back to you.
                </p>
                <button
                  onClick={() => setSubmitStatus("idle")}
                  className="btn-primary mt-6 rounded-xl px-6 py-3 text-sm font-bold text-white"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="glass-card rounded-[1.75rem] p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-3 border-b border-deep-green/10 pb-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-deep-green">Quote request</h3>
                    <p className="text-xs text-slate-500">All fields marked * are required.</p>
                  </div>
                  <span className="hidden rounded-full bg-pale-lime px-3 py-1 text-[11px] font-bold text-deep-green sm:inline-block">
                    Takes 1 minute
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                  >
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-red-100 text-[10px] font-bold">
                      !
                    </span>
                    {formError}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Service type" htmlFor="service" required className="sm:col-span-2">
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={(e) => update("service", e.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        <option value="">Select a service</option>
                        <option value="cleaning">Cleaning Service</option>
                        <option value="pest">Pest Control / Fumigation</option>
                        <option value="both">Both Cleaning &amp; Pest Control</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-deep-green/50" />
                    </div>
                  </Field>

                  <Field label="Property type" htmlFor="property-type" required>
                    <div className="relative">
                      <select
                        id="property-type"
                        name="propertyType"
                        required
                        value={formData.propertyType}
                        onChange={(e) => update("propertyType", e.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        <option value="">Select property type</option>
                        <option value="flat">Flat / Apartment</option>
                        <option value="duplex">Duplex</option>
                        <option value="house">Detached house</option>
                        <option value="office">Office / Commercial</option>
                        <option value="hotel">Hotel / Short-let</option>
                        <option value="school">School / Institution</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-deep-green/50" />
                    </div>
                  </Field>

                  <Field label="Size" htmlFor="size" required hint="e.g. 3 bedrooms or 500sqm">
                    <input
                      id="size"
                      name="size"
                      required
                      type="text"
                      placeholder="3 bedrooms"
                      value={formData.size}
                      onChange={(e) => update("size", e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Area in Lagos" htmlFor="area" required>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-deep-green/50" />
                      <input
                        id="area"
                        name="area"
                        required
                        type="text"
                        placeholder="e.g. Lekki, Ikeja, Yaba"
                        autoComplete="address-level2"
                        value={formData.area}
                        onChange={(e) => update("area", e.target.value)}
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </Field>

                  <Field label="Preferred time" htmlFor="preferred-time">
                    <div className="relative">
                      <select
                        id="preferred-time"
                        name="preferredWindow"
                        value={formData.preferredWindow}
                        onChange={(e) => update("preferredWindow", e.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        <option value="">Select preferred time</option>
                        <option value="morning">Morning (8am – 12pm)</option>
                        <option value="afternoon">Afternoon (12pm – 4pm)</option>
                        <option value="flexible">Flexible</option>
                        <option value="urgent">Urgent / ASAP</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-deep-green/50" />
                    </div>
                  </Field>

                  <Field label="Your name" htmlFor="name" required>
                    <input
                      id="name"
                      name="name"
                      required
                      type="text"
                      placeholder="Full name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Phone number"
                    htmlFor="phone"
                    required
                    hint="08123456789 or +2348123456789"
                    error={phoneError}
                    errorId="phone-error"
                  >
                    <input
                      id="phone"
                      name="phone"
                      required
                      type="tel"
                      inputMode="tel"
                      placeholder="08123456789"
                      autoComplete="tel"
                      aria-invalid={phoneError ? "true" : undefined}
                      aria-describedby={phoneError ? "phone-error" : undefined}
                      value={formData.phone}
                      onChange={(e) => {
                        update("phone", e.target.value);
                        if (phoneError) setPhoneError("");
                      }}
                      className={`${inputClass} ${phoneError ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                    />
                  </Field>

                  <Field label="Additional details" htmlFor="message" className="sm:col-span-2">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us anything else we should know..."
                      value={formData.message}
                      onChange={(e) => update("message", e.target.value)}
                      rows={3}
                      className={`${inputClass} resize-y`}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none sm:col-span-2 sm:text-base"
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? "Sending your request..." : "Get my free quote"}
                    {isSubmitting ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 sm:col-span-2">
                    By submitting, you agree to be contacted via WhatsApp, SMS or email.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* Areas served */}
      <section id="areas" className="scroll-mt-24 bg-mint py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <Reveal>
            <Eyebrow className="justify-center">Where we work</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              Areas we serve
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              We cover locations across Lagos and its surrounding communities.
            </p>
          </Reveal>
          <Reveal className="mt-9 flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-deep-green/10 bg-white px-5 py-2.5 text-sm font-semibold text-deep-green shadow-sm transition hover:-translate-y-0.5 hover:border-leaf-green/40 hover:text-green-ink"
              >
                {area}
              </span>
            ))}
          </Reveal>
          <p className="mt-7 text-sm text-slate-600">
            Don&apos;t see your area?{" "}
            <a href={`tel:${PHONE_NUMBER}`} className="font-bold text-deep-green underline decoration-yellow-accent decoration-2 underline-offset-4 hover:text-green-ink">
              Ask us
            </a>
            {" "}— we likely cover it.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-deep-green sm:text-4xl">
              A registered, trained and trusted team
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              The Touchpoint Cleaning Hub Ltd is a registered Nigerian company (RC 9944776)
              providing professional cleaning and pest control services. Our team is
              PECAN-trained and EHCON-compliant, ensuring safe and effective service for
              your home or business.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We use only NAFDAC-registered products and follow strict safety protocols to
              protect your family, pets and the environment.
            </p>
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-deep-green/10 bg-[#fbfdf9] p-6">
              <QuoteMark className="h-8 w-8 shrink-0 text-green-ink" />
              <div>
                <p className="text-lg font-bold italic text-deep-green">
                  Cleanliness is next to Godliness.
                </p>
                <p className="mt-2 text-sm text-slate-500">— Seriki Olalekan, Lead Visioner</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl sm:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team/fumigation.webp"
                alt="A Touchpoint technician carrying out a mosquito fogging treatment in Lagos"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-yellow-accent">
                  On the job
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  Certified technicians, professional equipment
                </p>
              </div>
            </div>
            {credentials.map((credential) => {
              const CredentialIcon = credential.icon;
              return (
                <div
                  key={credential.title}
                  className="rounded-2xl border border-deep-green/10 bg-pale-lime/50 p-5 transition hover:-translate-y-1 hover:bg-pale-lime"
                >
                  <CredentialIcon className="h-6 w-6 text-deep-green" />
                  <p className="mt-4 text-base font-extrabold text-deep-green">{credential.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{credential.text}</p>
                </div>
              );
            })}

            <a
              href="/images/team/pecan-cpd-certificate-2026.webp"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-deep-green/10 bg-white p-4 transition hover:-translate-y-1 hover:border-deep-green/25 hover:shadow-lg sm:col-span-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team/pecan-cpd-certificate-2026.webp"
                alt="PECAN 2026 certificate of attendance awarded to Seriki Olalekan of The Touchpoint Cleaning Hub"
                loading="lazy"
                className="h-20 w-28 shrink-0 rounded-lg object-cover object-top ring-1 ring-deep-green/10"
              />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <BadgeCheck className="h-3.5 w-3.5 text-deep-green" />
                  Verified document
                </span>
                <span className="mt-1 block text-sm font-extrabold text-deep-green">
                  PECAN CPD Certificate &middot; 2026
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                  Pest management training with EHCON, LASEPA and the Ogun State Ministry of
                  Environment.{" "}
                  <span className="font-semibold text-deep-green group-hover:underline">
                    View certificate
                  </span>
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-deep-green py-20 text-white sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-leaf-green/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-yellow-accent/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-accent">
              <span className="h-px w-6 bg-yellow-accent/70" />
              Get in touch
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              We&apos;re one message away
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pale-lime/80">
              Questions, quotes or urgent jobs — reach us any way that works for you.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Phone,
                title: "Call us",
                value: "+234 814 978 2306",
                caption: "Talk to a real person",
                href: `tel:${PHONE_NUMBER}`,
                label: "Call Touchpoint Cleaning Hub",
              },
              {
                icon: WhatsApp,
                title: "WhatsApp",
                value: "Chat with us",
                caption: "Fastest way to get a quote",
                href: WHATSAPP_URL,
                label: "Chat on WhatsApp",
              },
              {
                icon: Mail,
                title: "Email",
                value: "ismailseriki@gmail.com",
                caption: "We reply during business hours",
                href: "mailto:ismailseriki@gmail.com",
                label: "Email Touchpoint Cleaning Hub",
              },
            ].map((item) => {
              const ContactIcon = item.icon;
              return (
                <Reveal key={item.title}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target={item.href.startsWith("https://") ? "_blank" : undefined}
                    rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                    className="group flex h-full flex-col items-center rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur transition hover:-translate-y-1 hover:border-yellow-accent/50 hover:bg-white/10"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-yellow-accent transition group-hover:bg-yellow-accent group-hover:text-deep-green">
                      <ContactIcon className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-sm font-bold uppercase tracking-wider text-pale-lime/70">
                      {item.title}
                    </p>
                    <p className="mt-1.5 break-words text-base font-bold text-white">{item.value}</p>
                    <p className="mt-1 text-xs text-pale-lime/75">{item.caption}</p>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest pt-14 text-pale-lime/75 md:pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="inline-flex rounded-xl bg-white p-2 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="The Touchpoint Cleaning Hub Ltd"
                  className="h-10 w-auto"
                />
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed">
                Professional cleaning and pest control services in Lagos, Nigeria.
                Cleanliness is next to Godliness.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#services" className="transition hover:text-yellow-accent">Services</a></li>
                <li><a href="#results" className="transition hover:text-yellow-accent">Before &amp; after</a></li>
                <li><a href="#how-it-works" className="transition hover:text-yellow-accent">How it works</a></li>
                <li><a href="#pest-guide" className="transition hover:text-yellow-accent">Pest guide</a></li>
                <li><a href="#quote" className="transition hover:text-yellow-accent">Get a quote</a></li>
                <li><a href="#areas" className="transition hover:text-yellow-accent">Areas we serve</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event("touchpoint:install"))}
                    className="text-left transition hover:text-yellow-accent"
                  >
                    Install app
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">Contact</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={`tel:${PHONE_NUMBER}`} className="inline-flex items-center gap-2 transition hover:text-yellow-accent">
                    <Phone className="h-4 w-4" /> +234 814 978 2306
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-yellow-accent">
                    <WhatsApp className="h-4 w-4" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:ismailseriki@gmail.com" className="inline-flex items-center gap-2 break-all transition hover:text-yellow-accent">
                    <Mail className="h-4 w-4 shrink-0" /> ismailseriki@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs md:flex-row">
            <p>© 2026 The Touchpoint Cleaning Hub Ltd. RC 9944776</p>
            <div className="flex gap-5">
              <a href="#" className="transition hover:text-white">Privacy Policy</a>
              <a href="#" className="transition hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>

        {/* Space for the mobile action bar */}
        <div className="h-16 md:hidden" />
      </footer>

      {/* Desktop WhatsApp shortcut */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-[#20bd5b] md:grid"
      >
        <WhatsApp className="h-6 w-6" />
      </a>

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-deep-green/10 bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_30px_-12px_rgba(13,59,37,0.35)] backdrop-blur md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex flex-col items-center gap-1 rounded-xl bg-deep-green py-2.5 text-xs font-bold text-white transition active:scale-95"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-xl bg-[#25d366] py-2.5 text-xs font-bold text-white transition active:scale-95"
          >
            <WhatsApp className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href="#quote"
            className="flex flex-col items-center gap-1 rounded-xl bg-yellow-accent py-2.5 text-xs font-bold text-deep-green transition active:scale-95"
          >
            <ClipboardCheck className="h-4 w-4" />
            Get quote
          </a>
        </div>
      </div>
    </div>
  );
}
