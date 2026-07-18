export const siteConfig = {
  name: "Udom Dennis Owodiong",
  title: "Udom Dennis Owodiong — Building practical technology solutions for Africa",
  description:
    "Udom Dennis Owodiong is a Co-Founder at Tidal Bore Digital, engineering high-impact digital products that bridge the gap between complex technology and everyday user needs across Africa.",
  url: "https://udomdennisowodiong.com",
  email: "hello@tidalboredigital.com",
  location: "Nigeria",
  role: "Co-Founder, Tidal Bore Digital",
  social: {
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    github: "https://github.com",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#building", label: "Building" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const philosophyPillars = [
  {
    number: "01",
    title: "Build for actual users",
    description:
      "Every line of code should serve a human purpose. I prioritize user research and feedback loops to ensure we're solving real friction points.",
  },
  {
    number: "02",
    title: "Simple solutions win",
    description:
      "Complexity is the enemy of scale. I strive for lean architectures and intuitive interfaces that reduce cognitive load for the end user.",
  },
  {
    number: "03",
    title: "Long-term thinking",
    description:
      "We build for today but engineer for tomorrow. Sustainable growth requires foundation-level stability and foresight in technical choices.",
  },
] as const;

export const aboutFocusAreas = [
  {
    icon: "Terminal",
    title: "Product Development",
    description: "Translating vision into robust, scalable technical architectures.",
  },
  {
    icon: "GraduationCap",
    title: "EdTech",
    description: "Pioneering adaptive learning systems for the next generation.",
  },
] as const;

export const ventures = [
  {
    name: "Tidal Bore Digital",
    role: "Co-Founder",
    description:
      "A product studio dedicated to engineering practical software for businesses. We focus on bridging user needs with high-performance digital ecosystems.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmK9ToH15NdEn4T_7XG4z6ac2W8VVnh_yIxIzkmXFFutpxWFXUB74QfvlN-LbRb_NfIBJQi2RP27xL7ZGAmne-LgaaQh9aKxeBG0UAJBWqJlgtSXO2TnXERE0adhuLEwCJnhWWRf_TV8Gs6-vgB58cPSUWU-7HOA6zYjjFsGLcuCBGuJo_CVHdiL6mKmytK_sYCUunCagTZxUxvYFRpAkqSpwfn0C-CKKpcAbHrTcV6d7RiW0wfFpbEg",
    imageAlt:
      "A clean, minimalist workspace with dual monitors displaying software architecture diagrams and code editors.",
  },
  {
    name: "Practillery",
    role: "Founder / Product Lead",
    description:
      "An adaptive learning platform designed to empower students through data-driven educational pathways and accessible high-quality content.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBV73-8B1ZyX5kkPfh2F36PSbmifULnjHPsH4x5hKxonp-PgDZZ-445DxSaXw4CcsErar4Zl8iHF6JTM-HnjUxbopHD3PzengEFRZU8cZt8tCMvSZZC0Wtyyrlz_cCnjhAsR1GSTYcgkrXENAUPVkg3VC25EhCB43iM-CYQTN-EtyEd8O9hRM9Tcgt2KxMcB8iv4QNjAXs0A7TQWlr_vS8S6uqSDlMO2gesJmngP9eCxqa9QzqAtJqu-A",
    imageAlt:
      "An educational technology interface on a tablet, displaying a personalized learning dashboard with progress charts.",
  },
] as const;

export const experienceTimeline = [
  {
    period: "Present",
    title: "Technology Entrepreneur",
    description:
      "Scaling multiple ventures focused on the African digital economy and EdTech sectors.",
    current: true,
  },
  {
    period: "2021 — 2023",
    title: "Software Developer & Architect",
    description:
      "Engineering core systems for fintech and logistics platforms with a focus on reliability.",
    current: false,
  },
  {
    period: "2018 — 2021",
    title: "Founder (Early Ventures)",
    description:
      "Inception of first product ideas, experimenting with local market solutions and MVP building.",
    current: false,
  },
] as const;
