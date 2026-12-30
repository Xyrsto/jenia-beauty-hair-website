// Contactos e fotografias. Substituir antes de publicar o site.

// Número com indicativo, só dígitos (ex.: 3519XXXXXXXX).
export const WHATSAPP = '351000000000';

// Nome de utilizador do Instagram, sem @.
export const INSTAGRAM = 'beautyhairportugal';

// Fotografias: colocar os ficheiros em public/fotos e escrever o caminho,
// ex.: 'fotos/hero.jpg'. Vazio mostra um espaço reservado.
export const PHOTOS = {
  hero: 'fotos/hero.jpg',
  about: 'fotos/sobre.jpg',
  // w e h são o tamanho da imagem em píxeis (mostra a foto sem cortes).
  gallery: [
    { src: 'fotos/galeria-1.jpg', w: 1024, h: 1536 },
    { src: 'fotos/galeria-2.jpg', w: 1500, h: 2000 },
    { src: 'fotos/galeria-3.jpg', w: 1500, h: 2000 },
    { src: 'fotos/galeria-4.jpg', w: 1280, h: 1600 },
    { src: 'fotos/galeria-5.jpg', w: 1024, h: 681 },
    { src: 'fotos/galeria-6.jpg', w: 1333, h: 2000 },
  ],
};
