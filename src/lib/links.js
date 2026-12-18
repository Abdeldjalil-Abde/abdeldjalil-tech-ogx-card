import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Globe, Mail } from "lucide-react";

const enc = encodeURIComponent;

export function getPlatform() {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

// Android "intent:" link: opens the app if installed, otherwise Chrome loads the fallback URL.
const intent = ({ target, scheme, pkg, fallback }) =>
  `intent://${target}#Intent;scheme=${scheme};package=${pkg};S.browser_fallback_url=${enc(fallback)};end`;

const firstSegment = (url) => {
  try { return new URL(url).pathname.split("/").filter(Boolean)[0] ?? ""; } catch { return ""; }
};
const display = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/*
 * Strategy per platform:
 *  - iOS:      official https links (universal links) open the installed app, else the website.
 *              No custom schemes, so there is never an "invalid address" alert.
 *  - Android:  intent links targeting the app package, with the https page as fallback.
 *  - Desktop:  the https page (mailto for email) in a new tab.
 *  - WhatsApp: wa.me handles app-or-web on every platform by itself.
 */
export function getItems({ contact: c }) {
  const phone = c.whatsapp.replace(/\D/g, "");
  const wa = `https://wa.me/${phone}${c.whatsappMessage ? `?text=${enc(c.whatsappMessage)}` : ""}`;
  const igUser = firstSegment(c.instagram);
  const fbTarget = c.facebookPageId ? `page/${c.facebookPageId}` : `facewebmodal/f?href=${enc(c.facebook)}`;

  return [
    { id: "portfolio", label: "My Portfolio", sub: "Projects, skills and services", Icon: Globe, web: c.portfolio },
    { id: "email", label: "Email", sub: c.email, Icon: Mail, web: `mailto:${c.email}`, sameTab: true, copy: c.email },
    {
      id: "facebook", label: "Facebook", sub: display(c.facebook), Icon: FaFacebookF, web: c.facebook,
      android: intent({ target: fbTarget, scheme: "fb", pkg: "com.facebook.katana", fallback: c.facebook }),
    },
    {
      id: "instagram", label: "Instagram", sub: igUser ? `@${igUser}` : display(c.instagram), Icon: FaInstagram, web: c.instagram,
      android: igUser ? intent({ target: `instagram.com/_u/${igUser}/`, scheme: "https", pkg: "com.instagram.android", fallback: c.instagram }) : undefined,
    },
    { id: "whatsapp", label: "WhatsApp", sub: c.whatsapp, Icon: FaWhatsapp, web: wa },
  ];
}

// Props for an <a>. The href is always a working web link, so nothing can break or go blank.
export function linkProps(item) {
  const platform = getPlatform();
  const props = { href: item.web };
  if (platform === "desktop" && !item.sameTab) { props.target = "_blank"; props.rel = "noopener noreferrer"; }
  if (platform === "android" && item.android) {
    props.onClick = (e) => { e.preventDefault(); window.location.href = item.android; };
  }
  return props;
}
