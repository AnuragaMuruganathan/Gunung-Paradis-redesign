import type { StaticImageData } from "next/image";

import hero from "@img/hero.jpg";
import valleyMayong from "@img/valley-mayong.jpg";
import valley from "@img/valley.jpg";
import gardenSuite from "@img/garden-suite.jpg";
import gardenSuiteDinner from "@img/garden-suite-dinner.jpg";
import artistStudioBed from "@img/artist-studio-bed.jpg";
import villaJepun from "@img/villa-jepun.jpg";
import villaJepunFront from "@img/villa-jepun-front.jpg";
import mountainViewTerrace from "@img/mountain-view-terrace.jpg";
import villaCempaka from "@img/villa-cempaka.jpg";
import exclusive from "@img/exclusive.jpg";
import poolside from "@img/poolside.jpg";
import childrenPool from "@img/children-pool.jpg";
import rijsttafel from "@img/rijsttafel.jpg";
import dolphinsDawn from "@img/dolphins-dawn.jpg";
import dolphins from "@img/dolphins.jpg";
import tamblingan from "@img/tamblingan.jpg";
import ceremony from "@img/ceremony.jpg";
import templeWaterfall from "@img/temple-waterfall.jpg";
import blueLagoon from "@img/blue-lagoon.jpg";
import templeStatue from "@img/temple-statue.jpg";
import ricefields from "@img/ricefields.jpg";
import entrance from "@img/entrance.jpg";
import estate from "@img/estate.jpg";
import estate2 from "@img/estate-2.jpg";
import bathRelief from "@img/bath-relief.jpg";
import gardenView from "@img/garden-view.jpg";
import lounge from "@img/gallery-2.jpg";
import bedroom from "@img/gallery-3.jpg";
import kidsPool from "@img/gallery-4.jpg";
import staff from "@img/gallery-6.jpg";
import waterfallTemple from "@img/gallery-7.jpg";
import waterfallJump from "@img/waterfall.jpg";

export const images = { hero, valleyMayong, rijsttafel, bathRelief };

export const contact = {
  phone: "+62 813 3784 4944",
  phoneHref: "tel:+6281337844944",
  whatsapp: "6281337844944",
  email: "paradise@gunungparadis.com",
  messenger: "https://m.me/gunungparadisretreat",
  facebook: "https://www.facebook.com/GunungParadis/",
  address: "Jl Serma Nyoman Mangku, Ds Rangdu, North Bali",
  maps: "https://www.google.com/maps/search/?api=1&query=-8.2383948,114.9549106",
  policies: "https://gunungparadis.com/privacy-policy-2/",
  booking: "https://hotels.cloudbeds.com/reservation/xj5zYd/",
};

export const bookingUrl = (code?: string) => (code ? `${contact.booking}#room_type=${code}` : contact.booking);

export const nav = [
  { label: "Stay", href: "#stay" },
  { label: "Essence", href: "#essence" },
  { label: "Wellness", href: "#wellness" },
  { label: "Activities", href: "#activities" },
  { label: "Offers", href: "#offers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const facts = [
  { value: 180, suffix: "°", label: "Sea-to-volcano panorama" },
  { value: 2200, suffix: " m", label: "Mount Batukaru on the skyline" },
  { value: 5000, suffix: " m²", label: "Private tropical estate" },
  { value: 13, suffix: " km", label: "To Lovina beach" },
];

export type Unit = {
  name: string;
  line: string;
  facts: string[];
  code?: string;
  image: StaticImageData;
};

export const units: Unit[] = [
  {
    name: "Garden Suite",
    line: "Pergola suite facing the garden and the Rangdu–Munduk river valley.",
    facts: ["25 m² suite", "King bed", "Up to 3 guests"],
    code: "GS",
    image: gardenSuite,
  },
  {
    name: "Artist Studio",
    line: "Painted studio of artist Karien Froeling, opening onto the front garden.",
    facts: ["30 m² studio", "Art-filled", "Up to 3 guests"],
    code: "AS",
    image: artistStudioBed,
  },
  {
    name: "Villa Jepun",
    line: "Renovated stand-alone villa with open-air dining and full kitchen.",
    facts: ["3 bedrooms", "2 bathrooms", "Up to 6 guests"],
    code: "JP",
    image: villaJepun,
  },
  {
    name: "Mountain View Apartment",
    line: "Upper floor of Cempaka with a terrace over sea, rice fields and Munduk.",
    facts: ["3 bedrooms", "Panoramic terrace", "4–7 guests"],
    code: "MV",
    image: mountainViewTerrace,
  },
  {
    name: "Villa Cempaka",
    line: "Hilltop villa with a 180° view from the Bali Sea to the mountains.",
    facts: ["5 bedrooms", "4 bathrooms", "10–13 guests"],
    code: "VCP",
    image: villaCempaka,
  },
  {
    name: "Gunung Paradis Exclusive",
    line: "The entire estate — two villas, two pools and full hotel catering.",
    facts: ["8 bedrooms", "5,000 m²", "14–20 guests"],
    image: exclusive,
  },
];

export const pillars = [
  { title: "Holiday", line: "Freedom, nature and simply being.", image: valley, alt: "The garden looking over the valley to the volcanoes" },
  { title: "Health", line: "Organic food, spring water, yoga and massage.", image: blueLagoon, alt: "Turquoise pool below a jungle waterfall" },
  { title: "Happiness", line: "“It is paradise” — most guests say it within a day.", image: staff, alt: "A guest and our host smiling over a celebration cake" },
];

export const mealPlans = [
  { name: "Breakfast", note: "Included" },
  { name: "Paradise Breakfast", note: "Full menu" },
  { name: "Half Board", note: "+ 3-course dinner" },
  { name: "Full Service", note: "All meals & drinks" },
];

export const diets = ["Organic", "Vegan", "Vegetarian", "Gluten-free", "No MSG", "Kids' menu"];

export const treatments = [
  "Yoga",
  "Meditation",
  "Relax massage",
  "Deep tissue",
  "Hot stone",
  "Body scrub",
  "Energy healing",
  "Palm reading",
  "Mani & pedi",
  "Hair ritual",
  "Henna",
];

export type ActivityGroup = {
  id: string;
  label: string;
  image: StaticImageData;
  items: { name: string; meta?: string }[];
};

export const activities: ActivityGroup[] = [
  {
    id: "nature",
    label: "Nature",
    image: waterfallTemple,
    items: [
      { name: "Sambangan Secret Garden — slide & jump", meta: "3–3.5 h" },
      { name: "Munduk waterfall hike", meta: "1–2.5 h" },
      { name: "Banyumala twin waterfalls", meta: "1–1.5 h" },
      { name: "Mayong valley hike", meta: "2–3 h" },
      { name: "Tamblingan rainforest & lake canoe", meta: "1.5–2 h" },
      { name: "Rangdu village walk", meta: "1–1.5 h" },
    ],
  },
  {
    id: "sea",
    label: "Sea",
    image: dolphinsDawn,
    items: [
      { name: "Sunrise dolphin watching", meta: "06:00 / 08:00" },
      { name: "Snorkelling the Bali Sea" },
      { name: "Diving North Bali's best spots" },
      { name: "Parasailing, banana boat & wall climb", meta: "Temukus" },
    ],
  },
  {
    id: "wheels",
    label: "On wheels",
    image: ricefields,
    items: [
      { name: "Rice-field e-bike tour" },
      { name: "Downhill MTB, Tista to Rangdu", meta: "3 h" },
      { name: "Lake temple & Bedugul botanical garden", meta: "Driver" },
      { name: "Inland kampung tour", meta: "Driver" },
      { name: "Wilderness trail by buggy" },
      { name: "Scooter self-tour" },
    ],
  },
  {
    id: "culture",
    label: "Culture",
    image: templeWaterfall,
    items: [
      { name: "Temple visits & cleansing ceremonies" },
      { name: "Banjar hot springs & Buddhist monastery" },
      { name: "Balinese cooking class" },
      { name: "Balinese dance school" },
      { name: "Singaraja heritage tour" },
      { name: "Palm reading & art class" },
    ],
  },
  {
    id: "kids",
    label: "Kids",
    image: kidsPool,
    items: [
      { name: "Krisna Waterpark & Funtastic Park", meta: "Temukus" },
      { name: "Krisna Adventure", meta: "Sambangan" },
      { name: "TreeTop Adventure", meta: "Bedugul" },
      { name: "Waterpark Seririt" },
      { name: "Children's pool at the villa" },
    ],
  },
];

export const offers = [
  { name: "Authentic Bali", line: "Temples, villages and ceremonies", image: templeStatue },
  { name: "Bali Nature", line: "Waterfalls, lakes and rainforest", image: tamblingan },
  { name: "Ultimate Relaxation", line: "Massage, pool and nothing to do", image: childrenPool },
  { name: "Spiritual Bali", line: "Blessings, healing and stillness", image: ceremony },
  { name: "Private Retreat", line: "The whole estate for 9–18 guests", image: gardenSuiteDinner },
];

export type GalleryItem = { src: StaticImageData; alt: string };

export const gallery: GalleryItem[] = [
  { src: entrance, alt: "Carved Balinese entrance with guardian statues" },
  { src: villaJepunFront, alt: "Villa Jepun among frangipani trees" },
  { src: lounge, alt: "Lounge with Balinese art" },
  { src: gardenView, alt: "Four-poster bedroom" },
  { src: waterfallJump, alt: "Jumping into the pool at Sambangan Secret Garden" },
  { src: estate2, alt: "Bright double bedroom opening onto the garden" },
  { src: dolphins, alt: "Outrigger boat at sunrise on the Bali Sea" },
  { src: bedroom, alt: "Bedroom with mandala art" },
];

export const video = { id: "pJJQ1CDtFFE", poster: estate };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  image: StaticImageData;
  date: string;
  points: string[];
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "healthy-balinese-food",
    title: "Healthy Balinese food and how we prepare it",
    excerpt: "Fresh, organic and free of MSG, refined sugar and processed food.",
    image: rijsttafel,
    date: "2023-05-14",
    points: [
      "Fresh, mostly organic produce",
      "No MSG, refined sugar or processed food",
      "Cooked in coconut oil or butter",
      "Water from our own 135 m spring well",
      "Superfood smoothies and home-made kefir",
      "Wild-caught fish, vegan and vegetarian dishes",
      "Gluten-free bread, pancakes and pasta",
    ],
    body: [
      "Food is the base of how you feel on holiday. Our kitchen cooks Indonesian and Balinese dishes with high nutritional value, made fresh every day.",
      "Tell us about any diet before you arrive — vegetarian, vegan, coeliac or allergies — and the kitchen will plan around you.",
    ],
  },
  {
    slug: "ultimate-relaxing",
    title: "Ultimate relaxing is our signature",
    excerpt: "Yoga, massage and energy healing beside the pool, high above the Bali Sea.",
    image: poolside,
    date: "2023-04-06",
    points: [
      "Large pool with a massage pavilion",
      "Yoga and guided meditation",
      "Relax, deep tissue and hot-stone massage",
      "Balinese energy healing",
      "Staff who plan and take you on outings",
    ],
    body: [
      "Stress builds up quietly. At Gunung Paradis the pace slows down the moment you arrive — cool mountain air, a garden full of birds and nothing you have to do.",
      "Book treatments a day ahead and our staff arrange the rest, from a sunrise yoga class to a dolphin trip.",
    ],
  },
];

