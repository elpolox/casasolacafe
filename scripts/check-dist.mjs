import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const files = walk(root);
const html = files.filter((file) => file.endsWith('.html'));
const home = readFileSync(join(root, 'index.html'), 'utf8');
const failures = [];

function need(condition, message) {
  if (!condition) failures.push(message);
}

need(home.includes('Miguel Hidalgo'), 'home is missing the street address');
need(home.includes('7:30'), 'home is missing opening time');
need(home.includes('13:30'), 'home is missing closing time');
need(!home.includes('TODO'), 'a TODO is still on the home page');
need(home.includes('tel:+526241434616'), 'home is missing the phone link');
need(home.includes('https://wa.me/526241434616'), 'home is missing the WhatsApp link');
need(home.includes('mailto:casasolacafe@gmail.com'), 'home is missing the gmail address');
need(home.includes('mailto:hola@casasolacafe.com'), 'home is missing hola@');
need(home.includes('Cerrado'), 'Sunday is not marked closed in Spanish');
need(home.includes('Restaurant_Review-g152515-d1994825'), 'home is missing the Tripadvisor listing');
need(home.includes('"+52 624 143 4616"') || home.includes('+52 624 143 4616'), 'schema is missing the phone');
need(home.includes('MENUCCAESP010626.pdf'), 'home is missing the Spanish menu');
need(home.includes('MENUCCAENG010626.pdf'), 'home is missing the English menu');
need(home.includes('Casasola'), 'home is missing the name');
const english = readFileSync(join(root, 'en/index.html'), 'utf8');
need(english.includes('Closed'), 'Sunday is not marked closed in English');
need(english.includes('tel:+526241434616'), 'English home is missing the phone link');
need(english.includes('mailto:hola@casasolacafe.com'), 'English home is missing email');
need(existsSync(join(root, 'en/index.html')), 'English home is missing');
need(existsSync(join(root, 'galeria/index.html')), 'gallery page is missing');
need(existsSync(join(root, 'blog/index.html')), 'blog index is missing');
need(existsSync(join(root, 'blog/origenes-del-cafe/index.html')), 'Spanish article is missing');
need(existsSync(join(root, 'en/blog/where-coffee-comes-from/index.html')), 'English article is missing');
need(existsSync(join(root, 'menus/MENUCCAESP010626.pdf')), 'Spanish PDF was not copied');
need(existsSync(join(root, 'menus/MENUCCAENG010626.pdf')), 'English PDF was not copied');

const base = '/casasolacafe';
need(home.includes(`${base}/favicon.svg`), 'favicon is missing the base path');
need(home.includes(`${base}/rss.xml`), 'RSS link is missing the base path');
need(home.includes(`${base}/site.webmanifest`), 'manifest link is missing the base path');
need(home.includes(`${base}/en/`), 'English home link is missing the base path');
need(home.includes(`${base}/galeria/`), 'gallery link is missing the base path');
need(home.includes(`${base}/fonts/`), 'font URL is missing the base path');
need(home.includes(`${base}/brand/logo-white.webp`), 'logo is missing the base path');
need(home.includes(`${base}/menus/MENUCCAESP010626.pdf`), 'Spanish menu link is missing the base path');
const gallery = readFileSync(join(root, 'galeria/index.html'), 'utf8');
need(gallery.includes(`${base}/_astro/`) || gallery.includes(`${base}/`), 'gallery page is missing the base path');
need(/\.webp/.test(gallery), 'gallery page is missing images');
const post = readFileSync(join(root, 'blog/origenes-del-cafe/index.html'), 'utf8');
need(post.includes(`${base}/blog/origenes-del-cafe/`), 'blog post is missing the base path');
const englishPost = readFileSync(join(root, 'en/blog/where-coffee-comes-from/index.html'), 'utf8');
need(englishPost.includes(`${base}/en/blog/where-coffee-comes-from/`), 'English post is missing the base path');
const feed = readFileSync(join(root, 'rss.xml'), 'utf8');
need(feed.includes(`${base}/blog/`), 'RSS items are missing the base path');
need(feed.includes('https://elpolox.github.io/casasolacafe/'), 'RSS site URL is missing the project path');
const manifest = readFileSync(join(root, 'site.webmanifest'), 'utf8');
need(manifest.includes(`${base}/favicon.svg`), 'manifest icon is missing the base path');
need(manifest.includes(`"start_url": "${base}/"`) || manifest.includes(`"start_url": "${base}"`), 'manifest start URL is missing the base path');

const joined = html.map((file) => readFileSync(file, 'utf8')).join('\n');
need(!joined.includes('tripadvisor.com.mx"') && !joined.includes('tripadvisor.com.mx/">'), 'a generic Tripadvisor link remains');
need(!/>TODO</.test(joined) && !joined.includes('>TODO:'), 'a TODO remains in the built pages');

const articles = html.filter((file) => file.includes(`${join('blog')}` ) && file.includes('index.html'));
need(articles.length >= 12, `expected blog pages, found ${articles.length}`);

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}

console.log(`Checked ${html.length} HTML files. Address, hours, menus, gallery, blog, and both languages are present.`);
