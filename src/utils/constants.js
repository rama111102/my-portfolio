export const SITE_CONFIG = {
  name: "Rama",
  title: "Rama | Portfolio",
  description:
    "B.Tech Computer Science Engineering student passionate about web development, Python, and AI/ML.",
  email: "rama@example.com",
  github: "https://github.com/rama",
  linkedin: "https://linkedin.com/in/rama",
  resumePath: "/resume.pdf",
};

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const TYPING_STRINGS = [
  "Computer Science Student",
  "Web Developer",
  "Python Developer",
  "AI & ML Enthusiast",
];

export const ABOUT_BADGES = [
  "B.Tech CSE Student",
  "Web Development",
  "Python",
  "AI & Machine Learning",
  "Open to Internship Opportunities",
];

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "your_service_id",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "your_template_id",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key",
};

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: SITE_CONFIG.github,
    label: "Visit Rama's GitHub profile",
  },
  {
    name: "LinkedIn",
    url: SITE_CONFIG.linkedin,
    label: "Visit Rama's LinkedIn profile",
  },
  {
    name: "Email",
    url: `mailto:${SITE_CONFIG.email}`,
    label: "Send email to Rama",
  },
];
