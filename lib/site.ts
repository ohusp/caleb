export const APPLY_URL = "https://portal.calebdlc.university/apply";
export const STUDENT_PORTAL = "https://portal.calebdlc.university";
export const LMS_URL = "https://lms.calebdlc.university";

export function img(file: string) {
  return `/images/${file}`;
}

export const contact = {
  location: "Imota Lagos State, Nigeria",
  address: "Km 15, Ikorodu–Itokin Road, Imota, Lagos",
  postal: "P.M.B. 21238, Ikeja, Lagos",
  phone: "+234 803 297 1127",
  phoneHref: "tel:+2348032971127",
  email: "info@calebdlc.university",
  supportEmail: "support@calebdlc.university",
};

export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Admission",
    href: "/admission-requirements",
    children: [{ label: "Admission Requirements", href: "/admission-requirements" }],
  },
  {
    label: "Portal",
    href: "#",
    children: [
      { label: "Application Portal", href: APPLY_URL },
      { label: "Students Portal", href: STUDENT_PORTAL },
      { label: "LMS", href: LMS_URL },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "OER",
    href: "#",
    children: [
      { label: "Academic Journals", href: "https://academicjournals.org/journals.html" },
      { label: "DOAJ", href: "https://doaj.org" },
      { label: "AJOL", href: "https://www.ajol.info/index.php/ajol" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Admissions", href: "/admission-requirements" },
  { label: "Programmes", href: "#" },
  { label: "Contact", href: "/contact" },
];

export const supportLinks = [
  { label: "DLC Policy", href: "http://localhost/caleb/program-handbook/" },
  { label: "Student Portal", href: STUDENT_PORTAL },
  { label: "LMS", href: LMS_URL },
  { label: "Admission Requirements", href: "/admission-requirements" },
];

export const socials = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "WhatsApp", href: "#" },
  { label: "YouTube", href: "#" },
];
