import type { ImageMetadata } from 'astro';
import brunch01 from '../assets/gallery/brunch01.jpg';
import desayunos01 from '../assets/gallery/desayunos01.jpg';
import desayunos02 from '../assets/gallery/desayunos02.jpg';
import desayunos03 from '../assets/gallery/desayunos03.jpg';
import desayunos04 from '../assets/gallery/desayunos04.jpg';
import california01 from '../assets/gallery/california01.jpg';
import california02 from '../assets/gallery/california02.jpg';
import chilaquiles from '../assets/gallery/chilaquiles.jpg';
import chilaquiles02 from '../assets/gallery/chilaquiles02.jpg';
import omelettearrachera01 from '../assets/gallery/omelettearrachera01.jpg';
import omelettechilaquiles01 from '../assets/gallery/omelettechilaquiles01.jpg';
import benedictinos01 from '../assets/gallery/benedictinos01.jpg';
import florentinos01 from '../assets/gallery/florentinos01.jpg';
import hotcakes01 from '../assets/gallery/hotcakes01.jpg';
import frenchtoast01 from '../assets/gallery/frenchtoast01.jpg';
import crepa from '../assets/gallery/crepa.jpg';
import creppa02 from '../assets/gallery/creppa02.jpg';
import creppebrunch01 from '../assets/gallery/creppebrunch01.jpg';
import fruta01 from '../assets/gallery/fruta01.jpg';
import conchas01 from '../assets/gallery/conchas01.jpg';
import moyetes01 from '../assets/gallery/moyetes01.jpg';
import conchastalaveras01 from '../assets/gallery/conchastalaveras01.jpg';
import conchastalaveras02 from '../assets/gallery/conchastalaveras02.jpg';
import muffins01 from '../assets/gallery/muffins01.jpg';
import cinnamon01 from '../assets/gallery/cinnamon01.jpg';
import cinnamon02 from '../assets/gallery/cinnamon02.jpg';
import cinnamon03 from '../assets/gallery/cinnamon03.jpg';
import bloodymary01 from '../assets/gallery/bloodymary01.jpg';
import bloodymary02 from '../assets/gallery/bloodymary02.jpg';
import latteirish01 from '../assets/gallery/latteirish01.jpg';
import latteirish02 from '../assets/gallery/latteirish02.jpg';
import pastelcoco01 from '../assets/gallery/pastelcoco01.jpg';
import pasteldulce01 from '../assets/gallery/pasteldulce01.jpg';
import pasteldulce02 from '../assets/gallery/pasteldulce02.jpg';
import pasteldulce03 from '../assets/gallery/pasteldulce03.jpg';
import redvelvet01 from '../assets/gallery/redvelvet01.jpg';
import latte from '../assets/gallery/cafe-latte.jpg';
import frappeOverhead from '../assets/gallery/bebida-frappe-cenital.png';
import omelette from '../assets/gallery/brunch-omelette.jpg';
import hotcakesOld from '../assets/gallery/brunch-hotcakes.jpg';
import frappe from '../assets/gallery/bebida-frappe.png';
import roll from '../assets/gallery/postre-rollo.png';
import interior from '../assets/gallery/casa-interior.webp';

export type Mood = 'oro' | 'ventana' | 'vela' | 'mesa' | 'casa' | 'fiesta' | 'bebidas' | 'cafe' | 'postres';
export type TileLayout = 'wide' | 'tall' | 'regular' | 'story';

export type GalleryItem = {
  id: string;
  src: ImageMetadata;
  alt: { es: string; en: string };
  /** Omit when the photo should render with no caption or overlay. */
  caption?: { es: string; en: string };
  moods: Mood[];
  layout: TileLayout;
};

/** The public gallery is only the owner's 36 photos. No captions. */
export const gallery: GalleryItem[] = [
  {
    id: 'brunch01',
    src: brunch01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Plato de brunch con huevos, papas y café en la mesa de Casasola',
      en: 'Brunch plate with eggs, potatoes, and coffee on the Casasola table',
    },
  },
  {
    id: 'desayunos01',
    src: desayunos01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Desayuno con huevos, fruta y café',
      en: 'Breakfast with eggs, fruit, and coffee',
    },
  },
  {
    id: 'desayunos02',
    src: desayunos02,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Desayuno con huevos estrellados, tocino, crepa y hotcakes',
      en: 'Breakfast with fried eggs, bacon, a crepe, and hotcakes',
    },
  },
  {
    id: 'desayunos03',
    src: desayunos03,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Plato de desayuno con café y jugo',
      en: 'Breakfast plate with coffee and juice',
    },
  },
  {
    id: 'desayunos04',
    src: desayunos04,
    moods: [],
    layout: 'story',
    alt: {
      es: 'Desayuno servido en vertical, con café y fruta',
      en: 'A tall breakfast plate with coffee and fruit',
    },
  },
  {
    id: 'california01',
    src: california01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Hotcakes con huevo estrellado, tocino, fruta y un latte',
      en: 'Hotcakes with a fried egg, bacon, fruit, and a latte',
    },
  },
  {
    id: 'california02',
    src: california02,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Segunda toma del desayuno estilo California, con hotcakes y fruta',
      en: 'Second view of the California-style breakfast, with hotcakes and fruit',
    },
  },
  {
    id: 'chilaquiles',
    src: chilaquiles,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Chilaquiles en un plato de Casasola Café',
      en: 'Chilaquiles on a Casasola Café plate',
    },
  },
  {
    id: 'chilaquiles02',
    src: chilaquiles02,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Otra presentación de chilaquiles',
      en: 'Another plate of chilaquiles',
    },
  },
  {
    id: 'omelettearrachera01',
    src: omelettearrachera01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Omelette de arrachera',
      en: 'Skirt-steak omelette',
    },
  },
  {
    id: 'omelettechilaquiles01',
    src: omelettechilaquiles01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Omelette acompañado de chilaquiles',
      en: 'Omelette served with chilaquiles',
    },
  },
  {
    id: 'benedictinos01',
    src: benedictinos01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Huevos benedictinos con salsa',
      en: 'Eggs Benedict with sauce',
    },
  },
  {
    id: 'florentinos01',
    src: florentinos01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Huevos florentinos sobre pan, con ensalada y un mimosa',
      en: 'Eggs Florentine on toast, with salad and a mimosa',
    },
  },
  {
    id: 'hotcakes01',
    src: hotcakes01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Hotcakes con fruta y café',
      en: 'Hotcakes with fruit and coffee',
    },
  },
  {
    id: 'frenchtoast01',
    src: frenchtoast01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'French toast con fruta',
      en: 'French toast with fruit',
    },
  },
  {
    id: 'crepa',
    src: crepa,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Crepa de plátano y fresa con chocolate, café y jugo de naranja',
      en: 'Banana and strawberry crepe with chocolate, coffee, and orange juice',
    },
  },
  {
    id: 'creppa02',
    src: creppa02,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Crepa en un plato de brunch',
      en: 'A crepe on a brunch plate',
    },
  },
  {
    id: 'creppebrunch01',
    src: creppebrunch01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Crepa servida con el brunch',
      en: 'Crepe served with brunch',
    },
  },
  {
    id: 'fruta01',
    src: fruta01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Tazón de fruta fresca',
      en: 'Bowl of fresh fruit',
    },
  },
  {
    id: 'conchas01',
    src: conchas01,
    moods: [],
    layout: 'story',
    alt: {
      es: 'Conchas de pan dulce',
      en: 'Mexican concha sweet bread',
    },
  },
  {
    id: 'moyetes01',
    src: moyetes01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Molletes de carne con aguacate, papas y café',
      en: 'Beef molletes with avocado, potatoes, and coffee',
    },
  },
  {
    id: 'conchastalaveras01',
    src: conchastalaveras01,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Conchas junto a cerámica de talavera',
      en: 'Conchas beside Talavera pottery',
    },
  },
  {
    id: 'conchastalaveras02',
    src: conchastalaveras02,
    moods: [],
    layout: 'story',
    alt: {
      es: 'Otra toma de conchas con talavera',
      en: 'Another view of conchas with Talavera',
    },
  },
  {
    id: 'muffins01',
    src: muffins01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Muffins recién horneados',
      en: 'Freshly baked muffins',
    },
  },
  {
    id: 'cinnamon01',
    src: cinnamon01,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Rol de canela',
      en: 'Cinnamon roll',
    },
  },
  {
    id: 'cinnamon02',
    src: cinnamon02,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Rol de canela, segunda toma',
      en: 'Cinnamon roll, second view',
    },
  },
  {
    id: 'cinnamon03',
    src: cinnamon03,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Rol de canela, tercera toma',
      en: 'Cinnamon roll, third view',
    },
  },
  {
    id: 'bloodymary01',
    src: bloodymary01,
    moods: [],
    layout: 'story',
    alt: {
      es: 'Bloody Mary en copa alta',
      en: 'A tall Bloody Mary',
    },
  },
  {
    id: 'bloodymary02',
    src: bloodymary02,
    moods: [],
    layout: 'story',
    alt: {
      es: 'Segunda toma del Bloody Mary',
      en: 'Second view of the Bloody Mary',
    },
  },
  {
    id: 'latteirish01',
    src: latteirish01,
    moods: [],
    layout: 'regular',
    alt: {
      es: 'Latte irlandés en taza',
      en: 'Irish latte in a cup',
    },
  },
  {
    id: 'latteirish02',
    src: latteirish02,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Latte irlandés, otra toma',
      en: 'Irish latte, another view',
    },
  },
  {
    id: 'pastelcoco01',
    src: pastelcoco01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Pastel de coco',
      en: 'Coconut cake',
    },
  },
  {
    id: 'pasteldulce01',
    src: pasteldulce01,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Rebanada de pastel de dulce de leche',
      en: 'Slice of dulce de leche cake',
    },
  },
  {
    id: 'pasteldulce02',
    src: pasteldulce02,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Pastel de dulce de leche, segunda toma',
      en: 'Dulce de leche cake, second view',
    },
  },
  {
    id: 'pasteldulce03',
    src: pasteldulce03,
    moods: [],
    layout: 'wide',
    alt: {
      es: 'Pastel de dulce de leche, tercera toma',
      en: 'Dulce de leche cake, third view',
    },
  },
  {
    id: 'redvelvet01',
    src: redvelvet01,
    moods: [],
    layout: 'tall',
    alt: {
      es: 'Rebanada de pastel red velvet',
      en: 'Slice of red velvet cake',
    },
  },
];

/** Older frames kept only so blog covers and the about section still resolve. Not shown in the gallery. */
const archive: GalleryItem[] = [
  { id: 'cafe-latte', src: latte, moods: [], layout: 'regular', alt: { es: 'Latte en jarrito', en: 'Latte in a clay mug' } },
  { id: 'bebida-frappe-cenital', src: frappeOverhead, moods: [], layout: 'regular', alt: { es: 'Bebida de café, vista cenital', en: 'Coffee drink, overhead' } },
  { id: 'brunch-omelette', src: omelette, moods: [], layout: 'regular', alt: { es: 'Omelette de brunch', en: 'Brunch omelette' } },
  { id: 'brunch-hotcakes', src: hotcakesOld, moods: [], layout: 'wide', alt: { es: 'Hotcakes de brunch', en: 'Brunch hotcakes' } },
  { id: 'bebida-frappe', src: frappe, moods: [], layout: 'regular', alt: { es: 'Bebida de café', en: 'Coffee drink' } },
  { id: 'postre-rollo', src: roll, moods: [], layout: 'regular', alt: { es: 'Rollo de postre', en: 'Cake roll' } },
  { id: 'casa-interior', src: interior, moods: [], layout: 'wide', alt: { es: 'El comedor de Casasola', en: 'The Casasola dining room' } },
];

export const homeGalleryIds = ['crepa', 'benedictinos01', 'chilaquiles', 'hotcakes01', 'bloodymary01', 'pasteldulce01'];

export function galleryById(id: string): GalleryItem | undefined {
  return gallery.find((item) => item.id === id) ?? archive.find((item) => item.id === id);
}
