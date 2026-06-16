export const BRAND = {
  name: "Kedar Edits",
  tagline: "Professional Video Editing & Personal Branding",
  taglineLine1: "Professional Video Editing",
  taglineLine2: "& Personal Branding",
  experience: "4+ Years Experience",
  phone: "+91 7065266360",
  phoneHref: "tel:+917065266360",
  email: "Kedaredits5@gmail.com",
  emailHref: "mailto:Kedaredits5@gmail.com",
  instagram: "https://www.instagram.com/kedaredits_?igsh=eW0xNnppamR6dDgz",
  whatsapp: "https://wa.me/917065266360",
  whatsappMessage:
    "https://wa.me/917065266360?text=Hi%20Kedar%20Edits%2C%20I%20would%20like%20to%20discuss%20a%20video%20editing%20project.",
  domain: "kedaredits.com",
  logo: "/logo/logo.png",
};

export const NAV_SECTIONS = [
  { id: "video-editing", label: "Video Editing" },
  { id: "personal-branding", label: "Personal Branding" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const HERO_IMAGE = "/images/kedar-editor.jpg";
export const HERO_IMAGE_FALLBACK = "/images/kedar-workstation.svg";

export function getYouTubeThumbnail(videoId, quality = "hqdefault") {
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

export function getYouTubeEmbedUrl(videoId) {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0&playsinline=1`;
}
