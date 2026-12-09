/**
 * Facts from the current site, its map image, and details supplied by the owner:
 * phone, WhatsApp, emails, Sunday closed, and the Tripadvisor listing.
 */

import { withBase } from '../lib/base';

const configuredSite = import.meta.env.SITE || 'https://elpolox.github.io';

export const site = {
  name: 'Casasola Café & Brunch',
  legalName: 'Casasola Cafe & Brunch®',
  /** Origin from Astro `site`. Paths in this file already include `base`. */
  url: configuredSite.replace(/\/$/, ''),
  founded: 2009,
  /** Present on the current site. Not loaded by default; see README. */
  analyticsId: 'G-HLQHMR081Q',
  address: {
    streetAddress: 'Miguel Hidalgo SN entre 20 de Noviembre y Revolución de 1910',
    neighborhood: 'Col. Centro',
    /** Printed on the map image shipped with the current site. */
    postalCode: '23450',
    locality: 'Cabo San Lucas',
    region: 'B.C.S.',
    regionLong: 'Baja California Sur',
    country: 'Mexico',
    countryCode: 'MX',
  },
  geo: { lat: 22.886793, lng: -109.916828 },
  mapsUrl:
    'https://www.google.com/maps/place/Casasola+Cafe+%26+Brunch/@22.8869194,-109.9166892,19.2z/data=!4m5!3m4!1s0x86af4af02ce91c69:0x98bfef63088d5d11!8m2!3d22.886793!4d-109.916828',
  mapsEmbed: 'https://maps.google.com/maps?q=22.886793,-109.916828&z=17&output=embed',
  phoneDisplay: '624 143 4616',
  phoneTel: 'tel:+526241434616',
  phoneSchema: '+52 624 143 4616',
  whatsapp: 'https://wa.me/526241434616',
  emails: ['casasolacafe@gmail.com', 'hola@casasolacafe.com'],
  hours: {
    open: '07:30',
    close: '13:30',
    display: '7:30 AM – 13:30',
    /** Open days. Sunday is closed. */
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  billingUrl: 'https://www.nationalsoft-cloud.com/casasolacafe',
  menus: {
    es: withBase('/menus/MENUCCAESP010626.pdf'),
    en: withBase('/menus/MENUCCAENG010626.pdf'),
  },
} as const;

export const week = [
  { key: 'Mon', es: 'Lunes', en: 'Monday', open: true },
  { key: 'Tue', es: 'Martes', en: 'Tuesday', open: true },
  { key: 'Wed', es: 'Miércoles', en: 'Wednesday', open: true },
  { key: 'Thu', es: 'Jueves', en: 'Thursday', open: true },
  { key: 'Fri', es: 'Viernes', en: 'Friday', open: true },
  { key: 'Sat', es: 'Sábado', en: 'Saturday', open: true },
  { key: 'Sun', es: 'Domingo', en: 'Sunday', open: false },
] as const;

export function addressLine(): string {
  const a = site.address;
  return `${a.streetAddress}, ${a.neighborhood}, C.P. ${a.postalCode}, ${a.locality}, ${a.region} ${a.country}`;
}

/** Spelling cleaned; the meaning matches the current site. */
export const about = {
  es: [
    'En servicio desde el 2009, nos han catalogado como uno de los mejores restaurantes de desayuno y brunch en Los Cabos.',
    'En Casasola Café & Brunch sabemos lo importante que es comenzar el día con un rico desayuno, pero también lo importante que es hacerlo en un lugar agradable, fresco y con un buen ambiente de servicio.',
    'La experiencia de nuestro chef y el servicio de nuestros compañeros de trabajo te aseguran una estancia inolvidable y un buen sabor de boca al concluir tus mañanas con nosotros.',
  ],
  en: [
    'In service since 2009, we have been described as one of the best breakfast and brunch restaurants in Los Cabos.',
    'At Casasola Café & Brunch we know how important it is to start the day with a good breakfast, and how important it is to do it in a pleasant, fresh place with a genuine sense of service.',
    'Our chef’s experience and the care of our team are meant to make the stay memorable, and to leave a good taste as you finish your morning with us.',
  ],
} as const;

export const services = {
  es: [
    'Desayunos, brunch y deli',
    'Servicio para llevar',
    'Servicio a grupos de más de 5 personas (máximo 15), previa reservación con un día de anticipación',
  ],
  en: [
    'Breakfast, brunch, and deli',
    'Takeaway',
    'Groups larger than 5 (maximum 15), reserved at least one day ahead',
  ],
} as const;

export const payments = [
  { src: withBase('/payments/visa.webp'), alt: 'Visa', width: 108, height: 68 },
  { src: withBase('/payments/mastercard.webp'), alt: 'Mastercard', width: 108, height: 68 },
  { src: withBase('/payments/amex.webp'), alt: 'American Express', width: 70, height: 70 },
] as const;

export const socials = [
  { id: 'facebook', href: 'https://www.facebook.com/Casasolacafe/', label: 'Facebook' },
  { id: 'instagram', href: 'https://www.instagram.com/casasolacafe/', label: 'Instagram' },
  { id: 'x', href: 'https://twitter.com/casasolacafe', label: 'X' },
  { id: 'pinterest', href: 'https://es.pinterest.com/casasolacafe/', label: 'Pinterest' },
  {
    id: 'yelp',
    href: 'https://www.yelp.com/biz/casasola-cafe-y-brunch-cabo-san-lucas',
    label: 'Yelp',
  },
  {
    id: 'tripadvisor',
    href: 'https://www.tripadvisor.com.mx/Restaurant_Review-g152515-d1994825-Reviews-Casasola_Cafe_Brunch-Cabo_San_Lucas_Los_Cabos_Baja_California.html',
    label: 'Tripadvisor',
  },
  {
    id: 'restaurantguru',
    href: 'https://restaurantguru.com/Casasola-Cafe-and-Brunch-Cabo-San-Lucas',
    label: 'Restaurant Guru',
  },
] as const;

export const reviews = [
  {
    name: 'Priya S',
    photo: withBase('/reviews/priya.webp'),
    href: 'http://www.yelp.com/biz/casasola-cafe-y-brunch-cabo-san-lucas?hrid=Jtf9f58CFJ_Fb7MV_pTFAg',
    quote:
      'AMAZING is an understatement…my husband and I came here for breakfast…the food was amazing and service was excellent. I had the French toast, scrambled eggs, potatoes, bacon and fruit…my husband had the BRUNCH plate with a side order of a crepe with Philadelphia cheese and banana and it was delicious!!! The coffee was amazing …finally some American coffee!! We also had a green juice made fresh, nothing short of amazing. I definitely recommend this place for anyone looking to have a hearty, delicious breakfast…oh, did I mention that we only paid $22 for all that we ordered??? Yep…the price was right, the food was on point and the service was EXCELLENTE!!! I’m sorry that we found this place so late…but we have two more days in Beautiful CABO and we will definitely have breakfast there for the next two days!!!',
  },
  {
    name: 'C W.',
    photo: withBase('/reviews/cw.webp'),
    href: 'http://www.yelp.com/biz/casasola-cafe-y-brunch-cabo-san-lucas?hrid=cPLYXmAS08YwOzn5G6rplA',
    quote:
      'The food and service were the best we had in Cabo! I couldn’t believe how amazingly delicious the food was! Everything was very inexpensive too. It was a nice change from the overpriced marina. I am very sad we are leaving tomorrow. We will definitely be back next time we’re in Cabo! Thank you so much for the excellent food and service!',
  },
  {
    name: 'Kelly W.',
    photo: withBase('/reviews/kelly.webp'),
    href: 'http://www.yelp.com/biz/casasola-cafe-y-brunch-cabo-san-lucas?hrid=tqEAnK5BNAMJVDtvQVCHLA',
    quote:
      'Handmade squeezed orange juice! Holy cow! Ask for the wireless code after ordering for complimentary wifi. This is a local spot for sure. There are staff there that speak English if your Spanish isn’t so good.',
  },
] as const;

export const badges = [
  {
    src: withBase('/badges/restaurantguru-2022.webp'),
    alt: 'Restaurant Guru: Best cafe 2022 Casasola Cafe',
    caption: 'Best cafe 2022 · Restaurant Guru',
    href: 'https://restaurantguru.com/Casasola-Cafe-and-Brunch-Cabo-San-Lucas',
    width: 288,
    height: 406,
  },
  {
    src: withBase('/badges/culinary-2019.webp'),
    alt: 'Best Choice for Breakfast & Coffee 2019 – Culinary Awards Los Cabos',
    caption: 'Best Choice for Breakfast & Coffee 2019',
    href: '',
    width: 300,
    height: 264,
  },
  {
    src: withBase('/badges/tc-2021.webp'),
    alt: "Tripadvisor Travelers' Choice 2021",
    caption: "Travelers' Choice 2021",
    href: '',
    width: 300,
    height: 353,
  },
  {
    src: withBase('/badges/tc-2020.webp'),
    alt: "Tripadvisor Travelers' Choice 2020",
    caption: "Travelers' Choice 2020",
    href: '',
    width: 288,
    height: 338,
  },
  {
    src: withBase('/badges/coe-2019.webp'),
    alt: 'Tripadvisor Certificate of Excellence 2019',
    caption: 'Certificate of Excellence 2019',
    href: '',
    width: 136,
    height: 136,
  },
  {
    src: withBase('/badges/coe-2018.webp'),
    alt: 'Tripadvisor Certificado de Excelencia 2018',
    caption: 'Certificado de Excelencia 2018',
    href: '',
    width: 300,
    height: 225,
  },
] as const;

export const awards = [
  'Restaurant Guru Best cafe 2022',
  'Culinary Awards Los Cabos — Best Choice for Breakfast & Coffee 2019',
  "Tripadvisor Travelers' Choice 2021",
  "Tripadvisor Travelers' Choice 2020",
  'Tripadvisor Certificate of Excellence 2019',
  'Tripadvisor Certificado de Excelencia 2018',
] as const;
