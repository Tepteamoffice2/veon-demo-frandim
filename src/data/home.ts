// All facts of the homepage in one place. Source: veon/client.json and design/concept.md.
import type { ImageMetadata } from "astro";
import scandinavia from "../assets/img/scandinavia.jpg";
import sota from "../assets/img/sota.jpg";
import storozhnytsia from "../assets/img/storozhnytsia.jpg";
import uzhPoint from "../assets/img/uzh-point.jpg";
import avelon from "../assets/img/avelon.jpg";
import avelonThumb from "../assets/img/avelon-thumb.jpg";
import aura from "../assets/img/aura.jpg";

export const site = {
  name: "Франківський Дім",
  legalName: "ТОВ «ФРАНКІВСЬКИЙ ДІМ ІФ»",
  registry: "ЄДРПОУ 41043590",
  url: "https://frandim.com.ua/",
  email: "frankivsk.dim@ukr.net",
  title: "Квартири від забудовника: Івано-Франківськ, Ужгород, Трускавець",
  description: "Житлові комплекси забудовника «Франківський Дім» в Івано-Франківську, Ужгороді та Трускавці: адреси, ціни від 980 у.о./м², телефони відділів продажу.",
};

export const FUTURE_NOTE = "Розділ у розробці";

const phone = (text: string, tel: string) => ({ text, tel });
export type Phone = ReturnType<typeof phone>;
export const phones = {
  main: phone("+38 (067) 817-57-57", "+380678175757"),
  office: phone("+38 (034) 252-79-03", "+380342527903"),
  storozhnytsia: phone("+38 (098) 097-97-77", "+380980979777"),
  uzhPoint: phone("+38 (067) 997-77-97", "+380679977797"),
  avelon: phone("+38 (077) 555-33-30", "+380775553330"),
  aura: phone("+38 (099) 112-31-21", "+380991123121"),
  renovation: [phone("068 554 73 37", "+380685547337"), phone("095 005 00 40", "+380950050040")],
};

export const nav = [
  { href: "#projects", label: "Проєкти" },
  { href: "#progress", label: "Хід будівництва" },
  { href: "#trust", label: "Про забудовника" },
  { href: "#renovation", label: "З ремонтом" },
  { href: "#contacts", label: "Контакти" },
];

export interface House { id: string; number: string; street: string; city: string; name: string; image: ImageMetadata; }
export const houses: House[] = [
  { id: "sota", number: "58", street: "вул. Пасічна", city: "Івано-Франківськ", name: "ЖК «Сота»", image: sota },
  { id: "scandinavia", number: "60", street: "вул. Бандери", city: "Івано-Франківськ", name: "ЖК «Скандинавія – 3 черга»", image: scandinavia },
  { id: "storozhnytsia", number: "195", street: "вул. Капушанська", city: "Ужгород", name: "ЖК «Нова Сторожниця»", image: storozhnytsia },
  { id: "uzh-point", number: "30", street: "вул. Станційна", city: "Ужгород", name: "ЖК «Uzh Point»", image: uzhPoint },
  { id: "avelon", number: "2А", street: "бульв. Юрія Дрогобича", city: "Трускавець", name: "ЖК «Avelon»", image: avelon },
];
export const defaultHouse = "scandinavia";

/** Price scale of the projects block, у.о./м². */
export const scale = { min: 900, max: 1450, ticks: [1000, 1100, 1200, 1300] };
export const onScale = (value: number) => Math.round(((value - scale.min) / (scale.max - scale.min)) * 10000) / 100;

export interface Offer { label: string; price: number; }
/** `facts`: one line each; the parts of a line never break inside. */
/** `id` matches the house of the hero index, so a picked house can link to its row. */
export interface Complex { id: string; name: string; address?: string; facts: string[][]; offers: Offer[]; phone: Phone; image: ImageMetadata; }
export const cities: { id: string; name: string; complexes: Complex[] }[] = [
  {
    id: "ivano-frankivsk", name: "Івано-Франківськ", complexes: [
      { id: "sota", name: "ЖК «Сота»", address: "вул. Пасічна, 58", facts: [["1–2 кімнати,", "34,15–65,6 м²"], ["IV кв. 2027"]], offers: [{ label: "від", price: 980 }], phone: phones.main, image: sota },
      { id: "scandinavia", name: "ЖК «Скандинавія»", address: "вул. Бандери, 60", facts: [["3 черга:", "1–3 кімнати,", "42,7–98,95 м²,", "грудень 2027"]], offers: [{ label: "2 черга від", price: 1120 }, { label: "3 черга від", price: 1365 }], phone: phones.main, image: scandinavia },
    ],
  },
  {
    id: "uzhhorod", name: "Ужгород", complexes: [
      { id: "storozhnytsia", name: "ЖК «Нова Сторожниця»", address: "вул. Капушанська, 195", facts: [], offers: [{ label: "3 черга від", price: 1200 }], phone: phones.storozhnytsia, image: storozhnytsia },
      { id: "uzh-point", name: "ЖК «Uzh Point»", address: "вул. Станційна, 30", facts: [], offers: [{ label: "від", price: 1235 }], phone: phones.uzhPoint, image: uzhPoint },
    ],
  },
  {
    id: "truskavets", name: "Трускавець", complexes: [
      { id: "aura", name: "Апарт-комплекс «AURA»", facts: [["Апартаменти"]], offers: [{ label: "від", price: 1285 }], phone: phones.aura, image: aura },
      { id: "avelon", name: "ЖК «Avelon»", address: "бульвар Юрія Дрогобича, 2А", facts: [], offers: [], phone: phones.avelon, image: avelonThumb },
    ],
  },
];

/** Newest first. `at`: place on the calendar axis, 54 days = 82% of its width. */
export const reports = [
  { day: "21", month: "грудня 2026", iso: "2026-12-21", name: "ЖК «Сота»", city: "Івано-Франківськ", at: 82 },
  { day: "3", month: "грудня", iso: "2026-12-03", name: "ЖК «Скандинавія»", city: "Івано-Франківськ", at: 54.7 },
  { day: "3", month: "листопада", iso: "2026-11-03", name: "«AURA»", city: "Трускавець", at: 9.1 },
  { day: "28", month: "жовтня", iso: "2026-10-28", name: "ЖК «Avelon»", city: "Трускавець", at: 0 },
];

export const trust = {
  total: "2181",
  totalLabel: "квартиру вже здано",
  figures: [
    { value: "14", label: "років на ринку" },
    { value: "26", label: "збудованих будинків" },
    { value: "230+", label: "комерційних приміщень" },
  ],
  done: ["Діброва парк III черга", "Привокзальний", "Миру", "Lake Residence", "Сторожницький"],
};

export const works = [
  "фарбування стін і стелі", "натяжні стелі", "шпаклювання", "плитка у ванній та кухні", "сантехніка",
  "електромонтаж із фурнітурою", "опалення й тепла підлога", "ламінат і плінтус", "міжкімнатні двері",
];

export interface Office { phone: Phone; name?: string; place: string; address: string; }
export const offices: { city: string; items: Office[] }[] = [
  { city: "Івано-Франківськ", items: [
    { phone: phones.main, name: "«Сота», «Скандинавія»", place: "", address: "" },
    { phone: phones.office, place: "Головний офіс", address: "площа Ринок, 14, 3 поверх" },
  ] },
  { city: "Ужгород", items: [
    { phone: phones.storozhnytsia, name: "«Нова Сторожниця»", place: "Відділ продажу", address: "вул. Капушанська, 195" },
    { phone: phones.uzhPoint, name: "«Uzh Point»", place: "Відділ продажу", address: "вул. Станційна, 16/1" },
  ] },
  { city: "Трускавець", items: [
    { phone: phones.avelon, name: "«Avelon»", place: "Відділ продажу", address: "бульвар Юрія Дрогобича, 2А" },
    { phone: phones.aura, name: "«AURA»", place: "Відділ продажу", address: "вул. Т. Шевченка, 5" },
  ] },
];
export const mapUrl = (city: string, address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${city}, ${address.replace(", 3 поверх", "")}`)}`;

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/frankivskii_dim/" },
  { name: "Facebook", url: "https://www.facebook.com/574378209676546" },
  { name: "TikTok", url: "https://www.tiktok.com/@frankivsiy_dim" },
  { name: "YouTube", url: "https://www.youtube.com/@frandim" },
];

const department = (name: string, p: Phone, areaServed: string) =>
  ({ "@type": "ContactPoint", contactType: "sales", name, telephone: p.tel, areaServed, availableLanguage: "uk" });

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}#website`, name: site.name, url: site.url, inLanguage: "uk", publisher: { "@id": `${site.url}#organization` } },
    {
      "@type": ["Organization", "RealEstateAgent"], "@id": `${site.url}#organization`,
      name: site.name, legalName: site.legalName, url: site.url, email: site.email, telephone: phones.main.tel,
      address: { "@type": "PostalAddress", streetAddress: "площа Ринок, 14, 3 поверх", addressLocality: "Івано-Франківськ", addressCountry: "UA" },
      areaServed: cities.map((c) => ({ "@type": "City", name: c.name })),
      sameAs: socials.map((s) => s.url),
      contactPoint: [
        department("Відділ продажу ЖК «Нова Сторожниця»", phones.storozhnytsia, "Ужгород"),
        department("Відділ продажу ЖК «Uzh Point»", phones.uzhPoint, "Ужгород"),
        department("Відділ продажу ЖК «Avelon»", phones.avelon, "Трускавець"),
        department("Відділ продажу апарт-комплексу «AURA»", phones.aura, "Трускавець"),
      ],
    },
  ],
};
