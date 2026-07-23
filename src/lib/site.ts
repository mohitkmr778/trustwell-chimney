export const site = {
  name: "Trustwell",
  fullName: "Trustwell Chimney Repair & Service",
  tagline: "Chimney Repair & Service",
  phone: "8475907909",
  phoneHref: "tel:+918475907909",
  email: "mohitmshr20@gmail.com",
  whatsappHref: "https://wa.me/918475907909",
  address: "Kondli Banger, Near Shiv Mandir, Purani Haveli, Sec. 149, Noida - 201310",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Kondli+Banger+Near+Shiv+Mandir+Purani+Haveli+Sector+149+Noida+201310&output=embed",
  hours: [{ day: "Every Day", time: "Open 24 Hours" }],
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const brands = [
  "Elica",
  "Faber",
  "Hindware",
  "Kaff",
  "Glen",
  "Sunflame",
  "Prestige",
  "Crompton",
] as const;

export const services = [
  {
    title: "Chimney Repair",
    description:
      "Fixing suction issues, motor problems, noisy operation, and electrical faults so your chimney runs like new.",
    icon: "wrench",
  },
  {
    title: "Deep Cleaning & Servicing",
    description:
      "Removing stubborn grease, carbon, and oil deposits from filters, ducts, and motors for full suction power.",
    icon: "droplet",
  },
  {
    title: "Installation",
    description:
      "Professional wall-mount, island, and built-in chimney installation with clean ducting and secure fitting.",
    icon: "toolbox",
  },
  {
    title: "Reinstallation & Uninstallation",
    description:
      "Safely uninstalling and reinstalling your chimney during kitchen renovation or relocation.",
    icon: "move",
  },
  {
    title: "Motor & Suction Repair",
    description:
      "Diagnosing and replacing worn motors, capacitors, and blowers to restore maximum suction performance.",
    icon: "fan",
  },
  {
    title: "All Brands Supported",
    description:
      "Genuine parts and expert care for Elica, Faber, Hindware, Kaff, Glen, and every major chimney brand.",
    icon: "badge",
  },
] as const;

export const process = [
  { step: "01", title: "Call or Book Online", description: "Reach us by phone, WhatsApp, or the contact form with your issue." },
  { step: "02", title: "Free Inspection", description: "Our technician visits and diagnoses the exact problem on the spot." },
  { step: "03", title: "Repair or Service", description: "We fix, clean, or install using genuine parts and the right tools." },
  { step: "04", title: "Quality Check", description: "We test suction and performance before we consider the job done." },
] as const;

export const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "3,000+", label: "Chimneys Serviced" },
  { value: "All", label: "Major Brands" },
  { value: "Same-Day", label: "Service Available" },
] as const;

export const galleryItems = [
  {
    title: "Kitchen Chimney Installation",
    category: "Installation",
    image: "/images/gallery-kitchen.jpg",
    fit: "cover",
    imagePosition: "center 30%",
  },
  {
    title: "Deep Cleaning & Degreasing",
    category: "Servicing",
    image: "/images/hero-chimney.jpg",
    fit: "contain",
  },
  {
    title: "Motor & Suction Repair",
    category: "Repair",
    image: "/images/gallery-installed.jpg",
    fit: "cover",
    imagePosition: "center 15%",
  },
  {
    title: "Auto-Clean Chimney Service",
    category: "Servicing",
    image: "/images/gallery-kitchen.jpg",
    fit: "cover",
    imagePosition: "center 65%",
  },
  {
    title: "Gas Hob & Cooktop Fitting",
    category: "Installation",
    image: "/images/about-hob.jpg",
    fit: "contain",
  },
  {
    title: "Chimney Reinstallation",
    category: "Reinstallation",
    image: "/images/gallery-installed.jpg",
    fit: "cover",
    imagePosition: "center 55%",
  },
] as const;

export const testimonials = [
  {
    name: "Ritu Sharma",
    location: "Sector 150, Noida",
    quote:
      "Suction had almost stopped working on our 3-year-old chimney. Trustwell's technician found a worn motor, replaced it, and it runs like new now. Fair pricing too.",
  },
  {
    name: "Ankit Verma",
    location: "Sector 137, Noida",
    quote:
      "Booked a deep cleaning before Diwali. The team was on time, explained everything, and left the kitchen spotless. Will call them for the annual service every year.",
  },
  {
    name: "Priya Nair",
    location: "Kondli Banger, Noida",
    quote:
      "Got a new Faber chimney installed. Clean ducting work and no mess left behind. Very professional compared to the last vendor we used.",
  },
] as const;
