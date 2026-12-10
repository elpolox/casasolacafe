import type { ImageMetadata } from 'astro';
import aCozy from '../assets/gallery/a-cozy.jpg';
import aGolden from '../assets/gallery/a-golden.jpg';
import aMoody from '../assets/gallery/a-moody.jpg';
import aFlatlay from '../assets/gallery/a-flatlay.jpg';
import bCozy from '../assets/gallery/b-cozy.jpg';
import bFlatlay from '../assets/gallery/b-flatlay.jpg';
import cAiry from '../assets/gallery/c-airy.jpg';
import dFiesta from '../assets/gallery/d-fiesta.jpg';
import eMoody from '../assets/gallery/e-moody.jpg';
import eFlatlay from '../assets/gallery/e-flatlay.jpg';
import interior from '../assets/gallery/casa-interior.webp';
import firma from '../assets/gallery/casa-firma.webp';
import latte from '../assets/gallery/cafe-latte.jpg';
import hearts from '../assets/gallery/postre-corazon.jpg';
import roll from '../assets/gallery/postre-rollo.png';
import velvet from '../assets/gallery/postre-red-velvet.png';
import dulceCase from '../assets/gallery/postre-dulce-vitrina.png';
import dulceOverhead from '../assets/gallery/postre-dulce-cenital.png';
import coconut from '../assets/gallery/postre-coco.png';
import frappe from '../assets/gallery/bebida-frappe.png';
import frappeOverhead from '../assets/gallery/bebida-frappe-cenital.png';
import hotcakes from '../assets/gallery/brunch-hotcakes.jpg';
import benedicts from '../assets/gallery/brunch-benedicts.jpg';
import molletes from '../assets/gallery/brunch-molletes.jpg';
import omelette from '../assets/gallery/brunch-omelette.jpg';
import omeletteOverhead from '../assets/gallery/brunch-omelette-cenital.jpg';
import americano from '../assets/gallery/brunch-americano.jpg';
import americanoOverhead from '../assets/gallery/brunch-americano-cenital.jpg';
import clamatoClose from '../assets/gallery/bebida-clamato-1.jpg';
import clamatoIce from '../assets/gallery/bebida-clamato-2.jpg';
import clamatoFiesta from '../assets/gallery/bebida-clamato-3.jpg';
import clamatoOverhead from '../assets/gallery/bebida-clamato-4.jpg';

export type Mood = 'oro' | 'ventana' | 'vela' | 'mesa' | 'casa' | 'fiesta' | 'bebidas' | 'cafe' | 'postres';
export type TileLayout = 'wide' | 'tall' | 'regular' | 'story';

export type GalleryItem = {
  id: string;
  src: ImageMetadata;
  alt: { es: string; en: string };
  /** Omit, or leave blank, when a photo should render with no caption or overlay. */
  caption?: { es: string; en: string };
  moods: Mood[];
  layout: TileLayout;
};

/**
 * Reference shots (*_ref*) and duplicate 9:16 copies of the same frame were left out.
 * The clamato 9:16 photos are distinct frames, so they stay, with layout "story".
 * postre-dulce-nuez.png is the side angle of the same dulce de leche cake as the
 * case and overhead shots. It stays in the folder as the alternate and is not shown.
 * None of these frames show hands or other body parts.
 */
export const gallery: GalleryItem[] = [
  {
    id: 'brunch-omelette-cenital',
    src: omeletteOverhead,
    moods: ['oro', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital de un omelette de carne con papas y frijoles, entre molcajetes, mimosas, un latte, naranjas, huevos y tortillas',
      en: 'Overhead view of a beef omelette with potatoes and beans, surrounded by salsa molcajetes, mimosas, a latte, oranges, eggs, and tortillas',
    },
    caption: {
      es: 'La mesa, a la hora dorada',
      en: 'The table at golden hour',
    },
  },
  {
    id: 'brunch-hotcakes',
    src: hotcakes,
    moods: ['oro'],
    layout: 'wide',
    alt: {
      es: 'Hotcakes con huevo estrellado, tocino y frutos rojos, junto a un café y jugo de naranja',
      en: 'Hotcakes with a fried egg, bacon, and berries, beside coffee and orange juice',
    },
    caption: {
      es: 'Hotcakes, huevo y tocino',
      en: 'Hotcakes, egg, and bacon',
    },
  },
  {
    id: 'brunch-benedicts',
    src: benedicts,
    moods: ['oro'],
    layout: 'tall',
    alt: {
      es: 'Benedictinos crujientes con salsa holandesa, un hotcake con crema, café y mimosas',
      en: 'Crispy benedicts with hollandaise, a pancake with cream, coffee, and mimosas',
    },
    caption: {
      es: 'Benedictinos y un hotcake',
      en: 'Benedicts and a pancake',
    },
  },
  {
    id: 'brunch-molletes',
    src: molletes,
    moods: ['oro', 'ventana'],
    layout: 'regular',
    alt: {
      es: 'Molletes con carne deshebrada y aguacate, papas, salsa, café de olla y una mimosa junto a la ventana',
      en: 'Molletes with shredded beef and avocado, potatoes, salsa, clay-pot coffee, and a mimosa by the window',
    },
    caption: {
      es: 'Molletes de carne y aguacate',
      en: 'Beef and avocado molletes',
    },
  },
  {
    id: 'brunch-omelette',
    src: omelette,
    moods: ['oro'],
    layout: 'regular',
    alt: {
      es: 'Omelette con salsa roja, crema, queso fresco, rábano y cebolla, con papas, frijoles refritos y café de olla',
      en: 'Omelette with red salsa, cream, queso fresco, radish, and onion, with potatoes, refried beans, and café de olla',
    },
    caption: {
      es: 'Omelette con salsa y frijoles',
      en: 'Omelette with salsa and beans',
    },
  },
  {
    id: 'brunch-americano',
    src: americano,
    moods: ['oro'],
    layout: 'wide',
    alt: {
      es: 'Desayuno americano con huevos revueltos, salchichas, papas, sándwich de queso a la plancha y fruta, junto a un latte y una mimosa',
      en: 'American breakfast with scrambled eggs, sausages, potatoes, a grilled cheese sandwich, and fruit, beside a latte and a mimosa',
    },
    caption: {
      es: 'Desayuno americano',
      en: 'American breakfast',
    },
  },
  {
    id: 'brunch-americano-cenital',
    src: americanoOverhead,
    moods: ['oro', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital del desayuno americano: huevos revueltos, salchichas, papas, sándwich de queso, fruta, latte y mimosa',
      en: 'Overhead view of the American breakfast: scrambled eggs, sausages, potatoes, a cheese sandwich, fruit, a latte, and a mimosa',
    },
    caption: {
      es: 'El desayuno, desde arriba',
      en: 'The breakfast, from above',
    },
  },
  {
    id: 'bebida-clamato-3',
    src: clamatoFiesta,
    moods: ['bebidas', 'fiesta'],
    layout: 'regular',
    alt: {
      es: 'Bebida roja tipo clamato con apio, aceitunas y tomate, frente a papel picado y cempasúchil',
      en: 'A red clamato-style drink with celery, olives, and tomato, in front of papel picado and marigolds',
    },
    caption: {
      es: 'Clamato entre flores y papel picado',
      en: 'Clamato among flowers and papel picado',
    },
  },
  {
    id: 'a-cozy',
    src: aCozy,
    moods: ['oro'],
    layout: 'wide',
    alt: {
      es: 'Pan tostado con carne, queso y aguacate, junto a un café con espuma y luces cálidas desenfocadas',
      en: 'Toasted bread with meat, cheese, and avocado beside a foamy coffee and warm bokeh lights',
    },
    caption: {
      es: 'Luz de oro y un café humeante',
      en: 'Golden light and a steaming cup',
    },
  },
  {
    id: 'd-fiesta',
    src: dFiesta,
    moods: ['fiesta'],
    layout: 'tall',
    alt: {
      es: 'Omelette con rábanos, frijoles y papas sobre un mantel de fiesta, con cempasúchil y papel picado',
      en: 'Omelette with radishes, beans, and potatoes on a fiesta cloth, with marigolds and papel picado',
    },
    caption: {
      es: 'Color de fiesta en la mesa',
      en: 'Fiesta color on the table',
    },
  },
  {
    id: 'a-moody',
    src: aMoody,
    moods: ['vela'],
    layout: 'regular',
    alt: {
      es: 'Desayuno con aguacate y café de olla en una mesa oscura, iluminado por una vela',
      en: 'Breakfast with avocado and café de olla on a dark table, lit by a candle',
    },
    caption: {
      es: 'A la luz de la vela',
      en: 'By candlelight',
    },
  },
  {
    id: 'c-airy',
    src: cAiry,
    moods: ['ventana'],
    layout: 'wide',
    alt: {
      es: 'Omelette con frijoles, papas y jugo de naranja en una mesa clara junto a la ventana',
      en: 'Omelette with beans, potatoes, and orange juice on a pale table by the window',
    },
    caption: {
      es: 'Mañana clara junto a la ventana',
      en: 'A bright morning by the window',
    },
  },
  {
    id: 'b-cozy',
    src: bCozy,
    moods: ['oro'],
    layout: 'tall',
    alt: {
      es: 'Omelette con rábanos, frijoles y papas doradas, con un café de arte latte al fondo',
      en: 'Omelette with radishes, beans, and golden potatoes, with a latte in the background',
    },
    caption: {
      es: 'El plato y la taza, en la misma luz',
      en: 'Plate and cup in the same light',
    },
  },
  {
    id: 'e-moody',
    src: eMoody,
    moods: ['vela'],
    layout: 'regular',
    alt: {
      es: 'Omelette con salsa, frijoles y papas en madera oscura, con vela y jarra de barro',
      en: 'Omelette with salsa, beans, and potatoes on dark wood, with a candle and a clay jug',
    },
    caption: {
      es: 'Madera oscura, taza de barro',
      en: 'Dark wood, clay cup',
    },
  },
  {
    id: 'a-golden',
    src: aGolden,
    moods: ['ventana', 'oro'],
    layout: 'regular',
    alt: {
      es: 'Charola de desayuno con aguacate, papas y naranjas sobre madera, con luz de ventana',
      en: 'Breakfast tray with avocado, potatoes, and oranges on wood, in window light',
    },
    caption: {
      es: 'Naranjas y luz de media mañana',
      en: 'Oranges and mid-morning light',
    },
  },
  {
    id: 'casa-firma',
    src: firma,
    moods: ['casa'],
    layout: 'wide',
    alt: {
      es: 'Desayuno mexicano en mesa de madera rústica, con frijoles, papas y una taza humeante',
      en: 'Mexican breakfast on a rustic wood table, with beans, potatoes, and a steaming cup',
    },
    caption: {
      es: 'El desayuno de la casa',
      en: 'The house breakfast',
    },
  },
  {
    id: 'b-flatlay',
    src: bFlatlay,
    moods: ['mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital de un omelette con rábanos, papas, frijoles, café y jugo de naranja',
      en: 'Overhead view of an omelette with radishes, potatoes, beans, coffee, and orange juice',
    },
    caption: {
      es: 'La mesa, desde arriba',
      en: 'The table, from above',
    },
  },
  {
    id: 'e-flatlay',
    src: eFlatlay,
    moods: ['mesa', 'ventana'],
    layout: 'regular',
    alt: {
      es: 'Plato de brunch visto desde arriba, con café negro, flores y naranjas sobre madera',
      en: 'Brunch plate from above, with black coffee, flowers, and oranges on wood',
    },
    caption: {
      es: 'Café negro y naranja',
      en: 'Black coffee and orange',
    },
  },
  {
    id: 'casa-interior',
    src: interior,
    moods: ['casa'],
    layout: 'wide',
    alt: {
      es: 'Interior de Casasola Café: mesas, sillas de herrería y puertas de madera en Cabo San Lucas',
      en: 'Inside Casasola Café: tables, iron chairs, and wood doors in Cabo San Lucas',
    },
    caption: {
      es: 'El comedor, en el centro',
      en: 'The dining room, downtown',
    },
  },
  {
    id: 'cafe-latte',
    src: latte,
    moods: ['cafe', 'bebidas', 'casa'],
    layout: 'regular',
    alt: {
      es: 'Latte con arte de hoja en un jarrito de barro, en un marco polaroid que dice Me latte y lleva el logo de Casasola',
      en: 'A latte with leaf art in a clay jarrito, in a polaroid frame captioned Me latte with the Casasola logo',
    },
    caption: {
      es: 'Me latte, en jarrito',
      en: 'Me latte, in a jarrito',
    },
  },
  {
    id: 'postre-corazon',
    src: hearts,
    moods: ['postres', 'casa', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Pastelitos en forma de corazón con fresas y frambuesas sobre una tabla con el logo de Casasola',
      en: 'Heart-shaped mini cakes with strawberries and raspberries on a board with the Casasola logo',
    },
    caption: {
      es: 'Pastelitos de corazón',
      en: 'Heart-shaped cakes',
    },
  },
  {
    id: 'postre-rollo',
    src: roll,
    moods: ['postres', 'oro'],
    layout: 'regular',
    alt: {
      es: 'Rollo de canela con manzana caramelizada y crema, junto a un café',
      en: 'A cinnamon roll with caramelized apple and cream, beside a coffee',
    },
    caption: {
      es: 'Rollo de canela y manzana',
      en: 'Cinnamon roll with apple',
    },
  },
  {
    id: 'postre-velvet',
    src: velvet,
    moods: ['postres'],
    layout: 'tall',
    alt: {
      es: 'Rebanada de pastel red velvet con tres capas y betún blanco',
      en: 'A slice of red velvet cake with three layers and white frosting',
    },
    caption: {
      es: 'Red velvet',
      en: 'Red velvet',
    },
  },
  {
    id: 'postre-dulce-vitrina',
    src: dulceCase,
    moods: ['postres', 'casa'],
    layout: 'wide',
    alt: {
      es: 'Pastel de dulce de leche con nuez, en la vitrina, con un letrero que dice Dulce de Leche',
      en: 'A dulce de leche pecan cake in the display case, with a sign that reads Dulce de Leche',
    },
    caption: {
      es: 'Dulce de leche en la vitrina',
      en: 'Dulce de leche in the case',
    },
  },
  {
    id: 'postre-dulce-cenital',
    src: dulceOverhead,
    moods: ['postres', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital de un pastel de dulce de leche con nuez, decorado en flor',
      en: 'Overhead view of a dulce de leche pecan cake, decorated like a flower',
    },
    caption: {
      es: 'Dulce de leche, desde arriba',
      en: 'Dulce de leche, from above',
    },
  },
  {
    id: 'postre-coco',
    src: coconut,
    moods: ['postres'],
    layout: 'wide',
    alt: {
      es: 'Pastel cubierto de coco rallado, con coco fresco y leche a los lados',
      en: 'A cake covered in shredded coconut, with fresh coconut and milk beside it',
    },
    caption: {
      es: 'Pastel de coco',
      en: 'Coconut cake',
    },
  },
  {
    id: 'bebida-frappe',
    src: frappe,
    moods: ['bebidas', 'cafe'],
    layout: 'tall',
    alt: {
      es: 'Frappé de café helado con crema batida en una copa, entre granos de café',
      en: 'An iced coffee frappé with whipped cream in a goblet, among coffee beans',
    },
    caption: {
      es: 'Frappé en copa',
      en: 'Frappé in a glass',
    },
  },
  {
    id: 'bebida-frappe-cenital',
    src: frappeOverhead,
    moods: ['bebidas', 'cafe', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital de un frappé de café con crema, rodeado de granos y dos shots de espresso',
      en: 'Overhead view of a coffee frappé with cream, ringed with beans and two espresso shots',
    },
    caption: {
      es: 'El frappé, desde arriba',
      en: 'The frappé, from above',
    },
  },
  {
    id: 'a-flatlay',
    src: aFlatlay,
    moods: ['mesa', 'oro'],
    layout: 'tall',
    alt: {
      es: 'Charola con pan, aguacate y papas, rodeada de naranjas, café y flores, vista desde arriba',
      en: 'Tray of bread, avocado, and potatoes, ringed with oranges, coffee, and flowers, from above',
    },
    caption: {
      es: 'Naranjas alrededor de la charola',
      en: 'Oranges around the tray',
    },
  },
  {
    id: 'bebida-clamato-1',
    src: clamatoClose,
    moods: ['bebidas'],
    layout: 'story',
    alt: {
      es: 'Primer plano de una bebida roja tipo clamato, con apio, aceitunas, tomate y borde de chile',
      en: 'Close-up of a red clamato-style drink, with celery, olives, tomato, and a chile rim',
    },
    caption: {
      es: 'El clamato, de cerca',
      en: 'The clamato, up close',
    },
  },
  {
    id: 'bebida-clamato-2',
    src: clamatoIce,
    moods: ['bebidas'],
    layout: 'story',
    alt: {
      es: 'Bebida roja tipo clamato con cubos de hielo en el aire, sobre un fondo oscuro',
      en: 'A red clamato-style drink with ice cubes in the air, on a dark background',
    },
    caption: {
      es: 'Hielo en el aire',
      en: 'Ice in the air',
    },
  },
  {
    id: 'bebida-clamato-4',
    src: clamatoOverhead,
    moods: ['bebidas', 'mesa'],
    layout: 'regular',
    alt: {
      es: 'Vista cenital de una bebida tipo clamato rodeada de jitomate, limón, apio y aceitunas',
      en: 'Overhead view of a clamato-style drink ringed with tomato, lime, celery, and olives',
    },
    caption: {
      es: 'La bebida, desde arriba',
      en: 'The drink, from above',
    },
  },
];

export const homeGalleryIds = ['brunch-omelette-cenital', 'cafe-latte', 'postre-corazon', 'brunch-hotcakes', 'postre-dulce-vitrina', 'casa-interior'];

export function galleryById(id: string): GalleryItem | undefined {
  return gallery.find((item) => item.id === id);
}
