import type { Product } from "./types";
import oliveBread from "../assets/products/oliveBread.webp";
import cinammon from "../assets/products/cinammon.webp";
import crossiant from "../assets/products/crossiant.webp";
import fruitBread from "../assets/products/fruitBread.webp";
import doughnut from "../assets/products/doughnut.webp";
import semla from "../assets/products/semla-optimized.webp";


export const products: Product[] = [
  {
    id: 1,
    name: "Munk",
    description:
      "En mjuk och luftig munk fylld med söt vaniljkräm och lätt pudrad med socker. En perfekt kombination av sötma och friskhet som passar utmärkt till kaffet.",
    ingredients: ["Mjöl", "Socker", "Vanilj", "Ägg", "Smör", "Mjölk"],
    price: 35,
    image: doughnut,
    allergens: ["Gluten", "Mjölk"],
  },
  {
    id: 2,
    name: "Croissant",
    description:
      "En frasig och smörig croissant med gyllene yta och många tunna lager. Perfekt till frukost tillsammans med kaffe, ost eller marmelad.",
    ingredients: ["Mjöl", "Smör", "Jäst", "Mjölk"],
    price: 30,
    image: crossiant,
    allergens: ["Gluten", "Mjölk"],
  },
  {
    id: 3,
    name: "Kanelbulle",
    description:
      "En klassisk svensk kanelbulle fylld med aromatisk kanel och smör. Varsamt bakad för att ge en mjuk och saftig bulle med härligt gyllenbrun yta.",
    ingredients: ["Mjöl", "Socker", "Kanel", "Smör", "Mjölk", "Jäst"],
    price: 30,
    image: cinammon,
    allergens: ["Gluten", "Mjölk"],
  },
  {
    id: 5,
    name: "Fruktbröd",
    description:
      "Ett saftigt och smakrikt fruktbröd fyllt med torkad frukt och russin. Perfekt till frukost eller som ett lyxigt tillbehör till ost och kaffe.",
    ingredients: [
      "Mjöl",
      "Russin",
      "Torkade aprikoser",
      "Fikon",
      "Jäst",
      "Honung",
      "Salt"
    ],
    price: 70,
    image: fruitBread,
    allergens: ["Gluten"],
  },
  {
    id: 6,
    name: "Olivbröd",
    description:
      "Ett smakrikt hantverksbröd bakat med gröna och svarta oliver. Brödet har en saftig kärna och en krispig skorpa.",
    ingredients: ["Mjöl", "Oliver", "Jäst", "Salt", "Vatten"],
    price: 70,
    image: oliveBread,
    allergens: ["Gluten"],
  },
  {
    id: 7,
    name: "Semla",
    description:
      "En klassisk svensk semla fylld med mandelmassa och rikligt med vispad grädde, toppad med ett lätt lager florsocker.",
    ingredients: ["Mjöl", "Mandelmassa", "Grädde", "Mjölk", "Ägg"],
    price: 35,
    image: semla,
    allergens: ["Gluten", "Mjölk", "Nötter"],
  },
];
