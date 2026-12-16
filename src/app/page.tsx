"use client";

import { useState, useEffect, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";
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
  Phone,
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

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

// Each entry point opens WhatsApp with a distinct opener so the team knows
// where the enquiry came from and what the visitor needs.
const whatsappMessages = {
  floating:
    "Hello Touchpoint Cleaning Hub, I'm on your website and I have a question about your cleaning and pest control services in Lagos. Could you help me out?",
  mobileBar:
    "Hello Touchpoint Cleaning Hub, I'd like a quick quote for a cleaning or pest control job at my place in Lagos. What do you need from me to get started?",
  contactCard:
    "Hello Touchpoint Cleaning Hub, I found you through your website and I'd like a free, no-obligation quote. Please let me know what details you need and when you're next available.",
  footer:
    "Hello Touchpoint Cleaning Hub, I'd like to learn more about your cleaning and pest control services and pricing in Lagos. Please send me the details.",
} as const;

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

const heroSlides: {
  image: string;
  title: ReactNode;
  description: string;
}[] = [
  {
    image: "/images/hero-cleaning.webp",
    title: (
      <>
        Cleaning &amp;{" "}
        <span className="font-medium text-yellow-accent">pest control</span> in Lagos
      </>
    ),
    description:
      "Trusted by homes and businesses across Lagos. Safe, reliable and affordable services delivered by certified professionals.",
  },
  {
    image: "/images/hero-pest.webp",
    title: (
      <>
        We sweat the <span className="font-medium text-yellow-accent">details</span>, so you
        don&apos;t have to.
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

const propertyTypeLabels: Record<string, string> = {
  flat: "Flat / Apartment",
  duplex: "Duplex",
  house: "Detached house",
  office: "Office / Commercial",
  hotel: "Hotel / Short-let",
  school: "School / Institution",
  other: "Other",
};

const navLinks: [string, string][] = [
  ["Services", "#services"],
  ["Results", "#results"],
  ["How it works", "#how-it-works"],
  ["Pest guide", "#pest-guide"],
  ["Areas", "#areas"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const inputClass =
  "w-full rounded-xl border border-deep-green/15 bg-white px-4 py-3 text-sm text-deep-green shadow-sm outline-none transition placeholder:text-slate-400 focus:border-leaf-green focus:bg-white focus:ring-4 focus:ring-leaf-green/15";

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
        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-deep-green"
      >
        {label}
        {required && <span className="ml-1 text-[#b98310]">*</span>}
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

function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] ${
        light ? "text-yellow-accent" : "text-green-ink"
      } ${className}`}
    >
      <span className={`h-px w-7 ${light ? "bg-yellow-accent/70" : "bg-green-ink/50"}`} />
      {children}
    </span>
  );
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.22, ease: "easeIn" } },
};

const revealInitial = {
  up: { opacity: 0, y: 26 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
  scale: { opacity: 0, scale: 0.96 },
} as const;

const revealVisible = {
  up: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
} as const;

type RevealVariant = keyof typeof revealInitial;

function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={revealInitial[variant]}
      whileInView={revealVisible[variant]}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [results, setResults] = useState<Project[]>(defaultProjects);
  const [activeResult, setActiveResult] = useState(0);
  const [showAfter, setShowAfter] = useState(false);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [heroCycle, setHeroCycle] = useState(0);
  const [openPest, setOpenPest] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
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
        setShowAfter(false);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-rotate the hero, pausing on hover or focus.
  useEffect(() => {
    if (prefersReducedMotion || isHeroHovered) return;
    const interval = window.setInterval(() => {
      setCurrentHeroSlide((previous) => (previous + 1) % heroSlides.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, isHeroHovered, heroCycle]);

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

    const whatsappMessage = [
      "Hello Touchpoint Cleaning Hub,",
      "",
      "I would like a free, no-obligation quote for:",
      `• Service: ${serviceLabels[formData.service] ?? formData.service}`,
      `• Property: ${propertyTypeLabels[formData.propertyType] ?? formData.propertyType}`,
      `• Size: ${formData.size}`,
      `• Area in Lagos: ${formData.area}`,
      `• Preferred time: ${preferredTimeLabels[formData.preferredWindow] ?? "Flexible"}`,
      "",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Additional details: ${formData.message || "None"}`,
      "",
      "Please send me the quote and let me know the next available time.",
    ].join("\n");

    window.open(whatsappLink(whatsappMessage), "_blank", "noopener,noreferrer");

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-background text-foreground">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollProgress }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-yellow-accent"
        />
      {/* Top utility bar */}
      <div className="hidden bg-forest text-white md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-end gap-4 px-6 text-[11px] font-semibold tracking-wide text-white/70">
          <p className="inline-flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-yellow-accent" />
              Response within 30 minutes
            </span>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-1.5 font-bold text-white transition hover:text-yellow-accent"
            >
              <Phone className="h-3 w-3" />
              +234 814 978 2306
            </a>
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="site-header sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center" aria-label="Touchpoint Cleaning Hub home">
            {/* Logo extracted from the brand business card */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="The Touchpoint Cleaning Hub Ltd"
              className="h-10 w-auto sm:h-12"
            />
          </a>

          <nav
            className="hidden items-center gap-5 text-[13px] font-semibold text-deep-green/80 lg:flex xl:gap-7"
            aria-label="Primary navigation"
          >
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="nav-link transition-colors hover:text-deep-green">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <motion.a
              href="#quote"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="hidden items-center gap-2 rounded-full bg-yellow-accent px-4 py-2.5 text-xs font-bold text-forest shadow-sm transition-colors hover:bg-[#f6cf6b] sm:inline-flex sm:text-sm"
            >
              Get a Quote
              <ArrowUpRight className="hidden h-4 w-4 sm:block" />
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-deep-green/15 text-deep-green transition-colors hover:bg-mint lg:hidden"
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
          </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="mobile-navigation lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
                {navLinks.map(([label, href], index) => (
                  <motion.a
                    key={label}
                    href={href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.035, ease: EASE_OUT }}
                    className="flex min-h-[3.5rem] items-center justify-between border-b border-deep-green/10 font-display text-xl font-semibold text-deep-green transition-colors hover:text-green-ink"
                  >
                    {label}
                    <ArrowUpRight className="h-4 w-4 text-deep-green/40" />
                  </motion.a>
                ))}
                <a
                  href="#quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 mb-2 flex items-center justify-center gap-2 rounded-xl bg-yellow-accent px-4 py-3.5 text-sm font-bold text-forest"
                >
                  Get a quote
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero — landscape carousel frame with centered content */}
      <section
        id="top"
        aria-roledescription="carousel"
        aria-label="Touchpoint highlights"
        className="relative isolate overflow-hidden bg-forest"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        onFocus={() => setIsHeroHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsHeroHovered(false);
          }
        }}
      >
        <div className="relative isolate flex min-h-[calc(100svh-4.5625rem)] flex-col overflow-hidden bg-forest md:block md:min-h-[calc(100svh-6.8125rem)]">
          <div className="relative h-[clamp(10rem,28svh,16rem)] w-full shrink-0 overflow-hidden bg-forest md:absolute md:inset-0 md:h-full md:max-h-none">
            {heroSlides.map((slide, index) => (
              <motion.img
                key={slide.image}
                src={slide.image}
                alt=""
                aria-hidden="true"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                draggable={false}
                initial={false}
                animate={{
                  opacity: index === currentHeroSlide ? 1 : 0,
                  scale: index === currentHeroSlide ? 1 : 1.06,
                }}
                transition={{ duration: 1.1, ease: EASE_OUT }}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest via-forest/15 to-forest/25 md:hidden"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,rgba(11,42,33,0.78)_0%,rgba(11,42,33,0.52)_55%,rgba(11,42,33,0.28)_100%)] md:block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-t from-forest/70 via-transparent to-forest/35 md:block"
            />
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-3 pb-20 text-center sm:px-8 sm:pt-5 sm:pb-24 md:py-10 lg:py-12">
            <div className="w-full max-w-4xl">
              <div aria-live={isHeroHovered ? "polite" : "off"}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHeroSlide}
                    variants={heroContainer}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                  >
                    <motion.h1
                      variants={heroItem}
                      className="mx-auto mt-2.5 font-display text-[clamp(2rem,min(8.4vw,10svh),4.5rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-white text-balance sm:mt-5"
                    >
                      {heroSlides[currentHeroSlide].title}
                    </motion.h1>

                    <motion.p
                      variants={heroItem}
                      className="mx-auto mt-2 max-w-xl text-[13px] leading-snug text-white/80 sm:mt-4 sm:text-base sm:leading-relaxed lg:mt-5 lg:text-lg"
                    >
                      {heroSlides[currentHeroSlide].description}
                    </motion.p>

                    <motion.div
                      variants={heroItem}
                      className="mx-auto mt-3 flex w-full max-w-sm gap-2 sm:mt-7 sm:w-auto sm:max-w-none sm:justify-center sm:gap-3"
                    >
                      <motion.a
                        href="#quote"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 420, damping: 26 }}
                        className="group inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-yellow-accent px-3 py-2.5 text-[13px] font-bold text-forest shadow-[0_14px_28px_-12px_rgba(240,193,75,0.65)] transition-colors hover:bg-[#f6cf6b] sm:flex-none sm:gap-2 sm:px-7 sm:py-4 sm:text-base"
                      >
                        Get a free quote
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </motion.a>
                      <motion.a
                        href={`tel:${PHONE_NUMBER}`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 420, damping: 26 }}
                        className="btn-secondary inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-[13px] font-bold text-white sm:flex-none sm:gap-2 sm:px-7 sm:py-4 sm:text-base"
                      >
                        <Phone className="h-4 w-4" />
                        Call now
                      </motion.a>
                    </motion.div>

                    <motion.p
                      variants={heroItem}
                      className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-semibold text-white/80 sm:mt-5 sm:gap-x-5 sm:gap-y-1.5 sm:text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle className="h-3 w-3 text-yellow-accent sm:h-4 sm:w-4" />
                        Free, no-obligation quotes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-yellow-accent sm:h-4 sm:w-4" />
                        Response within 30 minutes
                      </span>
                    </motion.p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel controls */}
              <div className="mt-3 flex items-center justify-center sm:mt-6">
                <div className="flex items-center gap-1" role="group" aria-label="Choose a hero slide">
                  {heroSlides.map((slide, index) => (
                    <motion.button
                      key={slide.image}
                      type="button"
                      onClick={() => goToHeroSlide(index)}
                      aria-label={`Show slide ${index + 1} of ${heroSlides.length}`}
                      aria-current={index === currentHeroSlide ? "true" : undefined}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      className="group relative grid h-10 w-10 place-items-center rounded-full"
                    >
                      {index === currentHeroSlide ? (
                        <motion.span
                          layoutId="hero-dot"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute h-2 w-7 rounded-full bg-yellow-accent"
                        />
                      ) : (
                        <span className="block h-2 w-2 rounded-full bg-white/40 transition-colors group-hover:bg-white/70" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <section
        aria-label="Services at a glance"
        className="marquee relative overflow-hidden border-y border-forest/10 bg-yellow-accent py-3.5"
      >
        <div className="animate-marquee flex w-max items-center" aria-hidden="true">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              {allServices.map((service) => (
                <span
                  key={`${group}-${service}`}
                  className="flex items-center gap-5 whitespace-nowrap px-5 text-[13px] font-bold uppercase tracking-[0.1em] text-forest"
                >
                  {service}
                  <Sparkle className="h-3.5 w-3.5 shrink-0 text-forest/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">Services include {allServices.join(", ")}.</p>
      </section>

      {/* Trust strip */}
      <section aria-label="Why Lagos trusts Touchpoint" className="border-b border-deep-green/10 bg-background py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden bg-deep-green/10 md:grid-cols-4">
            {trustItems.map((item) => {
              const TrustIcon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3.5 bg-background px-4 py-5 sm:px-5 sm:py-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pale-lime text-green-ink">
                    <TrustIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-semibold leading-tight text-deep-green sm:text-base">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">{item.caption}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
                Services built around <span className="text-green-ink">your space</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base lg:justify-self-end lg:pb-1">
                From a quick refresh to a full deep clean or a complete pest treatment, we
                tailor every job to your property.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal variant="left" className="h-full">
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-forest p-7 text-white sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-leaf-green/20 blur-3xl"
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/10 text-lime-bright transition duration-300 group-hover:bg-yellow-accent group-hover:text-forest">
                      <SprayBottle className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-pale-lime/85">
                      Homes &amp; offices
                    </span>
                  </div>
                  <p className="mt-7 font-display text-sm text-lime-bright">01 — Cleaning</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                    Cleaning services
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-pale-lime/75">
                    A spotless space, handled with care and attention to detail.
                  </p>
                  <ul className="mt-7 grid flex-1 content-start gap-x-6 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                    {cleaningServices.map((service) => (
                      <li key={service} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-bright" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => chooseService("cleaning")}
                    className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-yellow-accent px-5 py-3 text-sm font-bold text-forest transition hover:bg-[#f6cf6b]"
                  >
                    Request a cleaning quote
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            </Reveal>

            <Reveal variant="right" className="h-full">
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-deep-green/10 bg-pale-lime p-7 text-deep-green sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-white/50 blur-3xl"
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-green-ink shadow-sm transition duration-300 group-hover:bg-deep-green group-hover:text-yellow-accent">
                      <Bug className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-green-ink">
                      Safe &amp; effective
                    </span>
                  </div>
                  <p className="mt-7 font-display text-sm text-green-ink">02 — Pest control</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                    Pest control services
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    Targeted treatments that protect your family, pets and property.
                  </p>
                  <ul className="mt-7 grid flex-1 content-start gap-x-6 gap-y-3 border-t border-deep-green/10 pt-6 sm:grid-cols-2">
                    {pestServices.map((service) => (
                      <li key={service} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-ink" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => chooseService("pest")}
                    className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-deep-green px-5 py-3 text-sm font-bold text-white transition hover:bg-forest"
                  >
                    Request a pest control quote
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Before & after results */}
      {results.length > 0 && (
        <section id="results" className="relative scroll-mt-24 overflow-hidden bg-forest py-20 text-white sm:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-leaf-green/15 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-yellow-accent/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <Reveal>
                <Eyebrow light>Before &amp; after</Eyebrow>
                <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                  Real spaces, <span className="text-yellow-accent">real results</span>
                </h2>
              </Reveal>
              <Reveal>
                <p className="max-w-md text-sm leading-relaxed text-pale-lime/70 sm:text-base lg:justify-self-end">
                  No filters and no stock photos — just a few of the spaces we&apos;ve cleaned
                  across Lagos. Switch between Before and After to compare.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-[1.35fr_1fr] lg:items-start">
              <Reveal variant="scale" className="min-w-0">
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-forest-soft shadow-2xl shadow-black/30">
                  <div className="relative aspect-[4/3]">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur sm:left-4 sm:top-4 sm:text-[11px]">
                      {results[activeResult].tag}
                    </span>

                    <div
                      role="group"
                      aria-label="Compare before and after"
                      className="absolute right-3 top-3 z-10 flex rounded-full border border-white/10 bg-black/55 p-1 backdrop-blur sm:right-4 sm:top-4"
                    >
                      <button
                        type="button"
                        onClick={() => setShowAfter(false)}
                        aria-pressed={!showAfter}
                        className={`relative rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                          showAfter ? "text-white/75 hover:text-white" : "text-deep-green"
                        }`}
                      >
                        {!showAfter && (
                          <motion.span
                            layoutId="compare-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-white"
                          />
                        )}
                        <span className="relative z-10">Before</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAfter(true)}
                        aria-pressed={showAfter}
                        className={`relative rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                          showAfter ? "text-deep-green" : "text-white/75 hover:text-white"
                        }`}
                      >
                        {showAfter && (
                          <motion.span
                            layoutId="compare-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-white"
                          />
                        )}
                        <span className="relative z-10">After</span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      <motion.img
                        key={`${results[activeResult].id}-${showAfter ? "after" : "before"}`}
                        src={showAfter ? results[activeResult].after : results[activeResult].before}
                        alt={`${showAfter ? "After" : "Before"}: ${results[activeResult].title}`}
                        initial={{ opacity: 0, scale: 1.025 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    </AnimatePresence>

                    <div
                      aria-live="polite"
                      className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-20 sm:p-6 sm:pt-24"
                    >
                      <p className="font-display text-xl font-semibold sm:text-2xl">
                        {results[activeResult].title}
                      </p>
                      <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                        {results[activeResult].note}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal className="flex min-w-0 flex-col gap-4">
                <div className="rounded-[1.5rem] border border-deep-green/10 bg-white p-3 shadow-xl shadow-black/20">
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
                          setShowAfter(false);
                        }}
                        aria-pressed={index === activeResult}
                        className={`relative flex min-w-[220px] shrink-0 items-center gap-3 rounded-2xl p-2.5 text-left transition-colors lg:w-full lg:min-w-0 ${
                          index === activeResult ? "" : "hover:bg-mint"
                        }`}
                      >
                        {index === activeResult && (
                          <motion.span
                            layoutId="result-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-2xl bg-pale-lime"
                          />
                        )}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={result.thumb}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="relative h-12 w-14 shrink-0 rounded-xl object-cover lg:h-14 lg:w-16"
                        />
                        <span className="relative min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-deep-green">
                            {result.title}
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-slate-500">
                            {result.tag} · {result.location}
                          </span>
                        </span>
                        <ArrowRight
                          className={`relative h-4 w-4 shrink-0 transition-colors ${
                            index === activeResult ? "text-green-ink" : "text-deep-green/30"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/team/equipment.webp"
                      alt="Professional STIHL fogging equipment"
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">Professional-grade equipment</p>
                      <p className="mt-1 text-xs leading-relaxed text-pale-lime/75">
                        STIHL foggers and NAFDAC-approved products on every job.
                      </p>
                    </div>
                  </div>
                  <motion.a
                    href="#quote"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 420, damping: 26 }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-accent px-5 py-3 text-sm font-bold text-forest transition-colors hover:bg-[#f6cf6b]"
                  >
                    Get a free quote
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-mint py-20 sm:py-28">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Simple process</Eyebrow>
              <h2 className="mt-4 max-w-md font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
                Three easy steps to a <span className="text-green-ink">spotless space</span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-600">
                From first contact to the final walkthrough — simple, clear and on time.
              </p>
              <a
                href="#quote"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-deep-green underline decoration-yellow-accent decoration-2 underline-offset-4 transition hover:text-green-ink"
              >
                Start your quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>

            <div>
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <Reveal key={step.number} delay={index * 0.08}>
                    <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-deep-green/15 py-6 last:border-b sm:grid-cols-[auto_auto_1fr] sm:items-start sm:gap-x-6 sm:py-7">
                      <span className="font-display text-4xl font-medium leading-none tracking-[-0.01em] tabular-nums text-green-ink/60 sm:text-5xl">
                        {step.number}
                      </span>
                      <span className="hidden h-12 w-12 place-items-center rounded-2xl bg-white text-deep-green shadow-sm ring-1 ring-deep-green/10 transition group-hover:-translate-y-0.5 group-hover:ring-green-ink/25 sm:grid">
                        <StepIcon className="h-5 w-5" />
                      </span>
                      <div className="col-span-2 sm:col-span-1">
                        <h3 className="font-display text-xl font-semibold text-deep-green sm:text-2xl">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pest education */}
      <section id="pest-guide" className="scroll-mt-24 bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <Reveal>
              <Eyebrow>Pest awareness</Eyebrow>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
                A clean space is your{" "}
                <span className="text-green-ink">first line of defence</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base lg:justify-self-end">
                Pests don&apos;t just appear — they come looking for food, water and shelter.
                Everyday cleaning removes all three. Here&apos;s what to know before you need a
                treatment.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <h3 className="font-display text-2xl font-semibold text-deep-green">Why it matters</h3>
            <div className="mt-5 grid gap-px overflow-hidden rounded-[1.75rem] bg-deep-green/10 md:grid-cols-3">
              {pestRisks.map((risk) => {
                const RiskIcon = risk.icon;
                return (
                  <div key={risk.title} className="bg-mint p-6 sm:p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-green-ink shadow-sm ring-1 ring-deep-green/5">
                      <RiskIcon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-5 text-base font-extrabold tracking-tight text-deep-green">
                      {risk.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{risk.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <h3 className="font-display text-2xl font-semibold text-deep-green">
                How to keep pests out
              </h3>
              <div className="mt-5">
                {cleanlinessPillars.map((pillar) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex gap-4 border-t border-deep-green/10 py-5 first:border-t-0 first:pt-0"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pale-lime text-green-ink">
                        <PillarIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-deep-green">{pillar.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal>
              <h3 className="font-display text-2xl font-semibold text-deep-green">
                Common pests in Lagos
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Tap a pest to see the signs, what attracts it and how to prevent it.
              </p>
              <div className="mt-5 divide-y divide-deep-green/10 overflow-hidden rounded-[1.75rem] border border-deep-green/10 bg-white">
                {commonPests.map((pest, index) => {
                  const isOpen = openPest === pest.name;
                  const panelId = `pest-panel-${index}`;
                  return (
                    <div key={pest.name}>
                      <button
                        type="button"
                        onClick={() => setOpenPest(isOpen ? null : pest.name)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-mint/60 sm:p-5"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                              isOpen ? "bg-deep-green text-yellow-accent" : "bg-pale-lime text-green-ink"
                            }`}
                          >
                            <Bug className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-bold text-deep-green">{pest.name}</span>
                            <span className="block text-xs text-slate-500">{pest.tagline}</span>
                          </span>
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-transparent bg-deep-green text-white"
                              : "border-deep-green/10 text-deep-green/60"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-2 px-4 pb-5 text-sm leading-relaxed text-slate-600 sm:px-5 sm:pl-[4.5rem]">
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
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-14 rounded-[2rem] bg-mint p-6 sm:p-9">
            <Eyebrow>Simple routine</Eyebrow>
            <h3 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-deep-green sm:text-4xl">
              A cleaning routine that keeps pests away
            </h3>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {cleaningRoutine.map((routine) => {
                const RoutineIcon = routine.icon;
                return (
                  <div key={routine.label} className="rounded-2xl border border-deep-green/5 bg-background p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-deep-green text-yellow-accent">
                        <RoutineIcon className="h-5 w-5" />
                      </span>
                      <h4 className="font-display text-xl font-semibold text-deep-green">{routine.label}</h4>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {routine.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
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

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-[2rem] border border-deep-green/10 bg-pale-lime p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-deep-green sm:text-2xl">
                Lagos-specific tips
              </h3>
              <p className="mt-1 text-sm text-slate-600">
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

            <Reveal className="rounded-[2rem] border border-deep-green/10 bg-sand p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-deep-green sm:text-2xl">
                When to call a professional
              </h3>
              <p className="mt-1 text-sm text-slate-600">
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

          <Reveal className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-forest px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
            <p className="max-w-2xl text-sm leading-relaxed text-pale-lime/80">
              <span className="font-display text-lg font-semibold text-white">Already seeing pests?</span>{" "}
              Cleaning helps prevent them, but an active infestation needs a safe, targeted treatment.
            </p>
            <a
              href="#quote"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-accent px-6 py-3 text-sm font-bold text-forest transition hover:bg-[#f6cf6b]"
            >
              Book a treatment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-pale-lime via-mint to-background py-20 sm:py-28">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Get started</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
              Tell us about <span className="text-green-ink">your space.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              Fill in a few details and we&apos;ll come back with a clear, no-obligation quote.
              Prefer to talk? Give us a call instead.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-deep-green ring-1 ring-deep-green/10">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Quick response</p>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Within 30 minutes during business hours.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-deep-green ring-1 ring-deep-green/10">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Honest pricing</p>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    A written quote with no hidden fees.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-deep-green ring-1 ring-deep-green/10">
                  <WhatsApp className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-deep-green">Chat with us</p>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Your request goes straight to our WhatsApp.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-col items-start gap-4 rounded-[1.75rem] bg-forest p-6 text-white">
              <div>
                <p className="font-display text-lg font-semibold">Need something urgent?</p>
                <p className="mt-1 text-xs leading-relaxed text-pale-lime/75 sm:text-sm">
                  Call or WhatsApp us now and we&apos;ll do our best to fit you in.
                </p>
              </div>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-accent px-4 py-2.5 text-sm font-bold text-forest transition hover:bg-[#f6cf6b]"
              >
                <Phone className="h-4 w-4" />
                +234 814 978 2306
              </a>
            </div>
          </Reveal>

          <Reveal>
            <AnimatePresence mode="wait" initial={false}>
              {submitStatus === "success" ? (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-deep-green/10 bg-background p-8 text-center shadow-xl shadow-deep-green/5 sm:p-10"
                >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-pale-lime text-green-ink ring-8 ring-pale-lime/50">
                  <CheckCircle className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-semibold text-deep-green">
                  Request sent!
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  Thank you. Your quote request has been prepared in WhatsApp — send the
                  message there and we&apos;ll get right back to you.
                </p>
                <button
                  onClick={() => setSubmitStatus("idle")}
                  className="btn-primary mt-6 rounded-full px-6 py-3 text-sm font-bold text-white"
                >
                  Send another request
                </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="rounded-[2rem] border border-deep-green/10 bg-background p-6 shadow-[0_36px_70px_-45px_rgba(11,42,33,0.45)] sm:p-8"
                >
                <div className="mb-6 flex items-center justify-between gap-3 border-b border-deep-green/10 pb-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-deep-green">
                      Quote request
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">All fields marked * are required.</p>
                  </div>
                  <span className="hidden rounded-full bg-pale-lime px-3 py-1 text-[11px] font-bold text-green-ink sm:inline-block">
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
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      {/* Areas served */}
      <section id="areas" className="scroll-mt-24 border-t border-deep-green/10 bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Where we work</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
              Areas we <span className="text-green-ink">serve</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              We cover locations across Lagos and its surrounding communities.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Don&apos;t see your area?{" "}
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="font-bold text-deep-green underline decoration-yellow-accent decoration-2 underline-offset-4 transition hover:text-green-ink"
              >
                Ask us
              </a>{" "}
              — we likely cover it.
            </p>
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              {areas.map((area, index) => (
                <motion.span
                  key={area}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: index * 0.035, ease: EASE_OUT }}
                  className="rounded-full border border-deep-green/10 bg-white px-5 py-2.5 text-sm font-semibold text-deep-green shadow-sm transition-colors hover:border-green-ink/30 hover:bg-pale-lime"
                >
                  {area}
                </motion.span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-4 max-w-lg font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-deep-green sm:text-5xl">
              A registered, trained and <span className="text-green-ink">trusted team</span>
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
            <figure className="mt-8 rounded-[1.75rem] border border-deep-green/10 bg-mint p-6 sm:p-7">
              <QuoteMark className="h-7 w-7 text-green-ink" />
              <blockquote className="mt-3 font-display text-2xl font-medium leading-snug text-deep-green sm:text-[1.75rem]">
                Cleanliness is next to Godliness.
              </blockquote>
              <figcaption className="mt-3 text-sm text-slate-500">
                — Seriki Olalekan, Lead Visioner
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] sm:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team/fumigation.webp"
                alt="A Touchpoint technician carrying out a mosquito fogging treatment in Lagos"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-yellow-accent">
                  On the job
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                  Certified technicians, professional equipment
                </p>
              </div>
            </div>
            {credentials.map((credential) => {
              const CredentialIcon = credential.icon;
              return (
                <div
                  key={credential.title}
                  className="rounded-2xl border border-deep-green/10 bg-white p-5 transition hover:-translate-y-1 hover:border-green-ink/25 hover:shadow-lg hover:shadow-deep-green/5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-pale-lime text-green-ink">
                    <CredentialIcon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-base font-extrabold text-deep-green">{credential.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{credential.text}</p>
                </div>
              );
            })}

            <a
              href="/images/team/pecan-cpd-certificate-2026.webp"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-[1.75rem] border border-deep-green/10 bg-mint p-4 transition hover:-translate-y-1 hover:border-green-ink/25 hover:shadow-lg hover:shadow-deep-green/5 sm:col-span-2 sm:gap-5 sm:p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/team/pecan-cpd-certificate-2026.webp"
                alt="PECAN 2026 certificate of attendance awarded to Seriki Olalekan of The Touchpoint Cleaning Hub"
                loading="lazy"
                className="h-20 w-28 shrink-0 rounded-xl object-cover object-top ring-1 ring-deep-green/10"
              />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <BadgeCheck className="h-3.5 w-3.5 text-green-ink" />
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
      <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-forest py-20 text-white sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-leaf-green/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-yellow-accent/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow light className="justify-center">
                Get in touch
              </Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                We&apos;re one <span className="text-yellow-accent">message</span> away
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pale-lime/75">
                Questions, quotes or urgent jobs — reach us any way that works for you.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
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
                href: whatsappLink(whatsappMessages.contactCard),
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
                <Reveal key={item.title} className="h-full">
                  <motion.a
                    href={item.href}
                    aria-label={item.label}
                    target={item.href.startsWith("https://") ? "_blank" : undefined}
                    rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="group flex h-full flex-col items-center rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-7 text-center backdrop-blur transition-colors hover:border-yellow-accent/40 hover:bg-white/[0.09]"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-yellow-accent transition group-hover:bg-yellow-accent group-hover:text-forest">
                      <ContactIcon className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-pale-lime/65">
                      {item.title}
                    </p>
                    <p className="mt-1.5 break-words font-display text-lg font-semibold text-white [overflow-wrap:anywhere] sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-pale-lime/70">{item.caption}</p>
                  </motion.a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-forest pt-16 text-pale-lime/70 md:pb-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="inline-flex rounded-2xl bg-white p-2.5 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="The Touchpoint Cleaning Hub Ltd"
                  className="h-9 w-auto"
                />
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed">
                Professional cleaning and pest control services in Lagos, Nigeria.
                Cleanliness is next to Godliness.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-pale-lime/60">
                <MapPin className="h-3.5 w-3.5 text-yellow-accent" />
                Lagos, Nigeria · RC 9944776
              </p>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">Explore</p>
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
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">Contact</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={`tel:${PHONE_NUMBER}`} className="inline-flex items-center gap-2 transition hover:text-yellow-accent">
                    <Phone className="h-4 w-4" /> +234 814 978 2306
                  </a>
                </li>
                <li>
                  <a href={whatsappLink(whatsappMessages.footer)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-yellow-accent">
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

          <div className="flex flex-col items-center justify-between gap-2 py-6 text-xs md:flex-row">
            <p>© 2026 The Touchpoint Cleaning Hub Ltd.</p>
            <p className="text-pale-lime/50">RC 9944776 · Lagos, Nigeria</p>
          </div>
        </div>

        {/* Space for the mobile action bar */}
        <div className="h-24 md:hidden" />
      </footer>

      {/* Desktop WhatsApp shortcut */}
      <a
        href={whatsappLink(whatsappMessages.floating)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] ring-4 ring-white/70 transition hover:scale-105 hover:bg-[#20bd5b] md:grid"
      >
        <WhatsApp className="h-6 w-6" />
      </a>

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-3 bottom-3 z-50 md:hidden">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-deep-green/10 bg-white/95 p-1.5 shadow-[0_20px_45px_-18px_rgba(11,42,33,0.55)] backdrop-blur-xl">
          <motion.a
            href={`tel:${PHONE_NUMBER}`}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-deep-green py-2.5 text-[11px] font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call
          </motion.a>
          <motion.a
            href={whatsappLink(whatsappMessages.mobileBar)}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#25d366] py-2.5 text-[11px] font-bold text-white"
          >
            <WhatsApp className="h-4 w-4" />
            WhatsApp
          </motion.a>
          <motion.a
            href="#quote"
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-0.5 rounded-xl bg-yellow-accent py-2.5 text-[11px] font-bold text-forest"
          >
            <ClipboardCheck className="h-4 w-4" />
            Get quote
          </motion.a>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
