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
  { name: "Milano Ornélio Clussé", role: "Conteúdo e vídeo", fullRole: "Criador de Conteúdo e Videomaker", image: "milano", position: "50% 25%" },
  { name: "Abdul Karim", role: "Design gráfico", fullRole: "Designer Gráfico", image: "abdul", position: "50% 25%" },
  { name: "Valbert Valentim", role: "Assistente administrativo", image: "valbert", position: "50% 25%" },
  { name: "Nancy Da Costa", role: "Host de Social Media", image: "nancy", position: "50% 0%" },
  { name: "Adjania Iaia Gomes", role: "Jornalista e Especialista em Comunicação", image: "adjania", position: "50% 0%" },
  { name: "Alison Okica", role: "Host de Social Media", image: "alison", position: "50% 20%" },
  { name: "Arianna Duarte", role: "Marketing e B2B", fullRole: "Gestora de Marketing e B2B", image: "arianna", position: "50% 10%" },
  { name: "Emerson Demésio Mendes", role: "Director Geral", image: "emerson", position: "50% 0%" },
  { name: "Atchutchi Ferreira", role: "CEO e Gestor de Projectos", image: "atchutchi", position: "50% 15%", scale: 1.14 },
  { name: "Clayton da Cruz L.J. Correia", role: "Chief Technology Officer", fullRole: "Chief Technology Officer (CTO)", image: "clayton", position: "50% 15%", scale: 1.06 },
  { name: "Sweline J. Mota Sambú", role: "Coordenação e operações", fullRole: "Coordenadora Administrativa e Operações, Relações Institucionais e Jurista", image: "sweline", position: "50% 10%" },
  { name: "Brinsan da Costa", role: "Host e criadora de conteúdo", fullRole: "Host de Social Media e Criadora de Conteúdo", image: "brinsan", position: "50% 15%" },
  { name: "Ianna Silva", role: "Host de Social Media", image: "ianna", position: "50% 0%" },
  { name: "Amelissa Barreto Duarte", role: "Design gráfico", fullRole: "Designer Gráfico", image: "amelissa", position: "50% 10%" },
  { name: "Carlos Rittos dos Santos", role: "Design gráfico", fullRole: "Designer Gráfico", image: "carlos", position: "50% 15%" },
  { name: "José Bondi", role: "Técnico Informático e Audiovisual", image: "jose", position: "50% 15%" },
] as const

export const galleryStartIndex = galleryTeam.findIndex(member => member.image === "atchutchi")
