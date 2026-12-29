import { PROFILE } from "./profile";

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@RohitMaurya139",
    href: PROFILE.githubUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/rohit139maurya",
    href: PROFILE.linkedinUrl,
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@rohiit.maurya",
    href: PROFILE.instagramUrl,
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;
