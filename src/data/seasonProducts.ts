import type { SeasonalProduct } from "./types";
import gingerBread from "../assets/products/gingerBread.webp";
import semla from "../assets/products/semla-optimized.webp";
import saffran from "../assets/products/saffran-optimized.webp";


export const seasonProducts: SeasonalProduct[] = [
  {
    "id": 1,
    "name": "Saffranslycka i Varje Tugga",
    "description": "Just nu bakar vi våra berömda saffranskusar. Vi använder endast äkta spansk saffran för den djupa färgen och rika smaken som hör vintern till.",
    "perks": ["Bakas färskt varje morgon", "Lokalproducerat mjöl"],
    "badge": "Säsongens Favorit",
    "image": saffran
  },
  {
    "id": 2,
    "name": "Semlans Tid",
    "description": "Vår klassiska semla med fluffigt vetebröd, fylld med hemgjord mandelmassa och lätt vispad grädde.",
    "perks": ["Bakas färskt varje morgon", "Endast under fettisdagen"],
    "badge": "Säsongens Favorit",
    "image": semla
  },
    {
        "id": 3,
        "name": "Pepparkaksdröm",
        "description": "Krispiga pepparkakor med en perfekt balans av kanel, ingefära och nejlika – en smak av julen i varje bit.",
        "perks": ["Bakas färskt varje morgon", "Endast under december"],
        "badge": "Säsongens Favorit",
        "image": gingerBread
    }
]
