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
    children: [
      { label: "Admission Requirements", href: "/admission-requirements" },
      { label: "Program Handbook", href: "/program-handbook" },
    ],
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
  { label: "Programmes", href: "/program-handbook" },
  { label: "Contact", href: "/contact" },
];

export const supportLinks = [
  { label: "Program Handbook", href: "/program-handbook" },
  { label: "Student Portal", href: STUDENT_PORTAL },
  { label: "LMS", href: LMS_URL },
  { label: "Admission Requirements", href: "/admission-requirements" },
];

export const socialHandle = "@cudlc_official";

export type SocialIcon = "Instagram" | "TikTok" | "X" | "Facebook" | "WhatsApp" | "YouTube" | "Telegram";

export const socials: { label: string; icon: SocialIcon; href: string }[] = [
  { label: "Instagram", icon: "Instagram", href: "https://www.instagram.com/cudlc_official" },
  { label: "TikTok", icon: "TikTok", href: "https://www.tiktok.com/@cudlc_official" },
  { label: "X (Twitter)", icon: "X", href: "https://x.com/cudlc_official" },
  { label: "Facebook", icon: "Facebook", href: "https://www.facebook.com/profile.php?id=61595921747778" },
  { label: "WhatsApp Channel", icon: "WhatsApp", href: "https://whatsapp.com/channel/0029VbDZKkaKwqSKdYqYPI18" },
  { label: "WhatsApp Broadcast Community", icon: "WhatsApp", href: "https://chat.whatsapp.com/GAc97Be913i4fYVdm1iLjh" },
  { label: "YouTube", icon: "YouTube", href: "https://www.youtube.com/@cudlc_official" },
  { label: "Telegram", icon: "Telegram", href: "https://t.me/Cudlc_official" },
];

function localPhone(digits: string) {
  return {
    display: `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`,
    tel: `tel:+234${digits.slice(1)}`,
    whatsapp: `https://wa.me/234${digits.slice(1)}`,
  };
}

export const helpdeskLines = ["09050884098", "08032971127"].map(localPhone);

export const officialLines = ["08111066581", "09079401471", "08133407155", "08032971127", "09050884098"].map(
  localPhone,
);

export const officialLines2 = ["08111066581", "09079401471", "08133407155"].map(
  localPhone,
);
