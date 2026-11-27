export const navLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Cultos", href: "/cultos" },
  { label: "Programas", href: "/programas" },
  { label: "Ação Social", href: "/acao-social" },
  { label: "Eventos", href: "/eventos" },
  { label: "Oração", href: "/oracao" },
  { label: "Doe", href: "/doe" },
  { label: "Contato", href: "/contato" },
] as const;

export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
