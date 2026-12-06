import type { BlogPost } from '../types/blog'

export const partnershipNewsSections = [
  {
    title: 'Uma colaboração mantida através de renovações',
    paragraphs: [
      'A ABIPTOM assinala um ano de parceria com a 1XBET na área do marketing e da comunicação promocional. Iniciada em 2025, a colaboração tem sido mantida através de renovações e de acções desenvolvidas em Bissau.',
      'A parceria centra-se na organização do trabalho de equipas de promoção para acções presenciais de divulgação da marca. O âmbito dos serviços inclui o contacto directo com o público e a distribuição de materiais promocionais identificados com a marca.',
    ],
  },
  {
    title: 'Organização e presença no terreno',
    paragraphs: [
      'O papel da ABIPTOM passa pela organização das equipas e pela coordenação do trabalho dos promotores no terreno. Esta componente operacional liga a preparação das acções à sua realização presencial em Bissau.',
      'As fotografias que acompanham esta notícia mostram momentos de preparação das equipas e de contacto durante as actividades. São registos do trabalho de comunicação e promoção desenvolvido no âmbito da parceria.',
      'Ao assinalar esta data, a ABIPTOM apresenta uma colaboração que integra o seu trabalho na área do marketing operacional e da comunicação de marcas na Guiné-Bissau.',
    ],
  },
]

export const partnershipNews: BlogPost = {
  id: 'noticia-parceria-abiptom-1xbet',
  slug: 'abiptom-1xbet-um-ano-de-parceria',
  title: 'ABIPTOM assinala um ano de parceria com a 1XBET',
  excerpt: 'Iniciada em 2025 e mantida através de renovações, a colaboração abrange a organização de equipas de promoção e acções presenciais de comunicação em Bissau.',
  content: partnershipNewsSections.map(section => `${section.title}\n\n${section.paragraphs.join('\n\n')}`).join('\n\n'),
  coverImage: '/images/blog/parceria-1xbet/equipa-promocao.webp',
  date: '2026-09-01',
  author: { id: 'equipa-abiptom', name: 'Equipa ABIPTOM', avatar: '/brand/abiptom-logo.png' },
  categories: [{ id: 'marketing', name: 'Marketing', slug: 'marketing', description: 'Comunicação e marketing de marcas' }],
  tags: [{ id: 'parcerias', name: 'Parcerias', slug: 'parcerias' }, { id: '1xbet', name: '1XBET', slug: '1xbet' }],
  readingTime: '2 min de leitura',
}
