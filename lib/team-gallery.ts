export function galleryDistance(index: number, position: number, count: number) {
  return ((index - position + count / 2) % count + count) % count - count / 2
}

export function galleryIndex(position: number, count: number) {
  return ((Math.round(position) % count) + count) % count
}

export function nearestGalleryPosition(position: number, index: number, count: number) {
  return position + galleryDistance(index, position, count)
}

export function pointerVelocity(ratio: number) {
  const value = Math.max(-1, Math.min(1, ratio))
  const strength = Math.max(0, (Math.abs(value) - 0.18) / 0.82)
  if (strength === 0) return 0
  return Math.sign(value) * strength * strength * 2
}

// Left to right around the initial centre. The order is intentionally curated.
export const galleryTeam = [
  { name: "Milano Ornélio Clussé", role: "Conteúdo e vídeo", fullRole: "Criador de Conteúdo e Videomaker", image: "milano" },
  { name: "Abdul Karim", role: "Design gráfico", fullRole: "Designer Gráfico", image: "abdul" },
  { name: "Valbert Valentim", role: "Assistente administrativo", image: "valbert" },
  { name: "Indira dos Santos", role: "Host de Social Media", image: "indira" },
  { name: "Nancy Da Costa", role: "Host de Social Media", image: "nancy" },
  { name: "Adjania Iaia Gomes", role: "Jornalista e Especialista em Comunicação", image: "adjania" },
  { name: "Alison Okica", role: "Host de Social Media", image: "alison" },
  { name: "Arianna Duarte", role: "Marketing e B2B", fullRole: "Gestora de Marketing e B2B", image: "arianna" },
  { name: "Emerson Demésio Mendes", role: "Director Geral", image: "emerson" },
  { name: "Atchutchi Ferreira", role: "CEO e Gestor de Projectos", image: "atchutchi" },
  { name: "Clayton da Cruz L.J. Correia", role: "Chief Technology Officer", fullRole: "Chief Technology Officer (CTO)", image: "clayton" },
  { name: "Sweline J. Mota Sambú", role: "Coordenação e operações", fullRole: "Coordenadora Administrativa e Operações, Relações Institucionais e Jurista", image: "sweline" },
  { name: "Brinsan da Costa", role: "Host e criadora de conteúdo", fullRole: "Host de Social Media e Criadora de Conteúdo", image: "brinsan" },
  { name: "Ianna Silva", role: "Host de Social Media", image: "ianna" },
  { name: "Chisiliana da Costa", role: "Host de Social Media", image: "chisiliana" },
  { name: "Amelissa Barreto Duarte", role: "Design gráfico", fullRole: "Designer Gráfico", image: "amelissa" },
  { name: "Carlos Rittos dos Santos", role: "Design gráfico", fullRole: "Designer Gráfico", image: "carlos" },
  { name: "José Bondi", role: "Técnico Informático e Audiovisual", image: "jose" },
] as const

export const galleryStartIndex = galleryTeam.findIndex(member => member.image === "atchutchi")
