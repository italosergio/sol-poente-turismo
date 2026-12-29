export interface Experiencia {
  id: string;
  hora: string;
  titulo: string;
  texto: string;
  imagem: string;
  alt: string;
}

export const empresa = {
  nome: 'Sol Poente Turismo',
  slogan: 'Venha conhecer os Lençóis Maranhenses',
  cidade: 'Barreirinhas · Maranhão',
  endereco: 'Rua Trinta e Um de Março, Barreirinhas/MA',
  whatsapp: '5598988341030',
  whatsappDisplay: '(98) 98834-1030',
  instagram: 'https://www.instagram.com/sol_poente_turismo72',
  instagramHandle: '@sol_poente_turismo72',
};

export const wa = (msg: string): string =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(msg)}`;

export const experiencias: Experiencia[] = [
  {
    id: 'lagoas',
    hora: 'O dia nas dunas',
    titulo: 'Dunas e lagoas',
    texto:
      'O clássico dos Lençóis: areia branca até onde a vista alcança e lagoas de água cristalina entre as dunas. Traga a família e os amigos para desfrutar dessas belezas naturais.',
    imagem: '/images/lagoas.webp',
    alt: 'Lagoa entre dunas dos Lençóis Maranhenses ao entardecer',
  },
  {
    id: 'rio',
    hora: 'Pelo rio',
    titulo: 'Rio Preguiças',
    texto:
      'Navegar pelo Rio Preguiças saindo de Barreirinhas, entre manguezais e comunidades ribeirinhas, no ritmo calmo de quem conhece cada curva do rio.',
    imagem: '/images/rio-preguicas.webp',
    alt: 'Lancha de passeio no Rio Preguiças, Barreirinhas',
  },
  {
    id: 'por-do-sol',
    hora: 'Fim de tarde',
    titulo: 'O pôr do sol que dá nome à casa',
    texto:
      'Quando o sol baixa sobre as dunas, o céu vira laranja e as lagoas espelham a luz. É a hora da Sol Poente — e a foto que você leva para casa.',
    imagem: '/images/por-do-sol-vertical.webp',
    alt: 'Pôr do sol sobre as dunas dos Lençóis Maranhenses',
  },
];

export const galeria: { src: string; alt: string }[] = [
  { src: '/images/hero-por-do-sol.webp', alt: 'Pôr do sol sobre lagoa e dunas' },
  { src: '/images/dunas-aereo.webp', alt: 'Vista aérea de dunas e lagoas' },
  { src: '/images/farol.webp', alt: 'Lancha no Rio Preguiças com farol ao fundo' },
  { src: '/images/lagoas.webp', alt: 'Lagoa entre dunas ao entardecer' },
  { src: '/images/rio-preguicas.webp', alt: 'Passeio de lancha pelo Rio Preguiças' },
  { src: '/images/por-do-sol-vertical.webp', alt: 'Sol se pondo nas dunas' },
];
