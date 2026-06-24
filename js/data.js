/* =========================================================
   La Pizza Mons — Données du menu
   Les prix sont en euros (€). Les images se trouvent
   dans le dossier ./images/
   ========================================================= */

const MENU = [
  /* ---------------- PIZZAS ---------------- */
  {
    id: "pizza-marinara",
    cat: "Pizzas",
    name: "Marinara",
    desc: "Sauce tomate, ail, origan, huile d'olive. La plus authentique.",
    price: 9.5,
    img: "images/Marinara.webp",
  },
  {
    id: "pizza-margarita",
    cat: "Pizzas",
    name: "Margarita",
    desc: "Sauce tomate, mozzarella fior di latte, basilic frais.",
    price: 10.5,
    img: "images/Margarita.webp",
  },
  {
    id: "pizza-4-fromage",
    cat: "Pizzas",
    name: "4 Fromages",
    desc: "Mozzarella, gorgonzola, parmesan et chèvre fondants.",
    price: 13.5,
    img: "images/4 fromage.webp",
  },
  {
    id: "pizza-celeste",
    cat: "Pizzas",
    name: "Celeste",
    desc: "Mozzarella, jambon de Parme, roquette et copeaux de parmesan.",
    price: 14.0,
    img: "images/Celeste.webp",
  },
  {
    id: "pizza-gusto",
    cat: "Pizzas",
    name: "Gusto",
    desc: "Sauce tomate, mozzarella, légumes grillés et pesto maison.",
    price: 13.0,
    img: "images/Gusto.webp",
  },
  {
    id: "pizza-epinard",
    cat: "Pizzas",
    name: "Épinard",
    desc: "Crème, mozzarella, épinards frais, ail et ricotta.",
    price: 12.5,
    img: "images/Épinard.webp",
  },

  /* ---------------- PÂTES ---------------- */
  {
    id: "pates-bolognaise",
    cat: "Pâtes",
    name: "Bolognaise",
    desc: "Tagliatelles, sauce bolognaise mijotée, parmesan.",
    price: 12.0,
    img: "images/Bolognaise.webp",
  },
  {
    id: "pates-carbonara",
    cat: "Pâtes",
    name: "Carbonara",
    desc: "Crème, lardons, jaune d'œuf, parmesan, poivre.",
    price: 12.5,
    img: "images/Carbonara.webp",
  },
  {
    id: "pates-pesto",
    cat: "Pâtes",
    name: "Pesto",
    desc: "Pâtes au pesto de basilic, pignons et parmesan.",
    price: 12.0,
    img: "images/Pesto.webp",
  },
  {
    id: "pates-saumon",
    cat: "Pâtes",
    name: "Saumon",
    desc: "Crème, saumon fumé, aneth et zeste de citron.",
    price: 14.5,
    img: "images/Saumon.webp",
  },
  {
    id: "pates-scampis",
    cat: "Pâtes",
    name: "Scampis",
    desc: "Scampis poêlés à l'ail, tomates cerises et persil.",
    price: 15.0,
    img: "images/Scampis.webp",
  },
  {
    id: "pates-jambon-creme",
    cat: "Pâtes",
    name: "Jambon Crème",
    desc: "Tagliatelles, crème onctueuse, jambon et champignons.",
    price: 12.5,
    img: "images/Jambon crème.webp",
  },
  {
    id: "pates-melanzane",
    cat: "Pâtes",
    name: "Melanzane",
    desc: "Aubergines, sauce tomate, mozzarella et basilic.",
    price: 13.0,
    img: "images/Melanzane.webp",
  },
  {
    id: "pates-farandole",
    cat: "Pâtes",
    name: "Farandole de Tagliatelles",
    desc: "Assortiment de tagliatelles aux saveurs italiennes.",
    price: 14.0,
    img: "images/Farandole de tagliatelles.webp",
  },

  /* ---------------- LASAGNES ---------------- */
  {
    id: "lasagne-bolognese",
    cat: "Lasagnes",
    name: "Lasagne Bolognese",
    desc: "Lasagnes maison à la bolognaise, gratinées au four.",
    price: 13.5,
    img: "images/Lasagne bolognese.webp",
  },

  /* ---------------- CALZONES ---------------- */
  {
    id: "calzone-fromage",
    cat: "Calzones",
    name: "Calzone Fromage",
    desc: "Chausson garni de mozzarella et ricotta fondantes.",
    price: 12.0,
    img: "images/Calzone fromage.webp",
  },
  {
    id: "calzone-aubergine",
    cat: "Calzones",
    name: "Calzone Aubergine",
    desc: "Chausson aux aubergines grillées, mozzarella et tomate.",
    price: 12.5,
    img: "images/Calzone Aubergine.webp",
  },
  {
    id: "calzone-lily",
    cat: "Calzones",
    name: "Calzone Lily",
    desc: "Jambon, champignons, mozzarella et sauce tomate.",
    price: 13.0,
    img: "images/Calzone Lily.webp",
  },
  {
    id: "calzone-maya",
    cat: "Calzones",
    name: "Calzone Maya",
    desc: "Garniture généreuse aux légumes et fromage gratiné.",
    price: 13.0,
    img: "images/Calzone Maya.webp",
  },

  /* ---------------- PANUOZZOS ---------------- */
  {
    id: "panuozzo-napolitaine",
    cat: "Panuozzos",
    name: "Panuozzo Napolitaine",
    desc: "Pain napolitain garni façon pizza, mozzarella et tomate.",
    price: 11.0,
    img: "images/Panuozzo Napolitaine.webp",
  },
  {
    id: "panuozzo-burger",
    cat: "Panuozzos",
    name: "Panuozzo Burger",
    desc: "Steak haché, cheddar, salade et sauce burger.",
    price: 12.0,
    img: "images/Panuozzo Burger.webp",
  },
  {
    id: "panuozzo-merguez",
    cat: "Panuozzos",
    name: "Panuozzo Merguez",
    desc: "Merguez grillées, oignons, harissa et crudités.",
    price: 11.5,
    img: "images/Panuozzo Merguez.webp",
  },
  {
    id: "panuozzo-mitrallette",
    cat: "Panuozzos",
    name: "Panuozzo Mitraillette",
    desc: "Viande, frites, fromage et sauce au choix.",
    price: 12.5,
    img: "images/Panuozzo Mitrallette.webp",
  },
  {
    id: "panuozzo-chicken",
    cat: "Panuozzos",
    name: "Panuozzo Chicken",
    desc: "Émincé de poulet mariné, crudités et sauce blanche.",
    price: 12.0,
    img: "images/Panuozzo chicken.webp",
  },
  {
    id: "panuozzo-mortadella",
    cat: "Panuozzos",
    name: "Panuozzo Mortadella",
    desc: "Mortadelle, burrata, pistache et roquette.",
    price: 12.5,
    img: "images/Panuozzo mortadella.webp",
  },

  /* ---------------- ESCALOPES ---------------- */
  {
    id: "escalope-maison",
    cat: "Escalopes",
    name: "Escalope Maison",
    desc: "Escalope panée, garniture et frites maison.",
    price: 14.0,
    img: "images/Nos escalopes.webp",
  },
];

/* Ordre d'affichage des catégories */
const CATEGORIES = [
  "Pizzas",
  "Pâtes",
  "Lasagnes",
  "Calzones",
  "Panuozzos",
  "Escalopes",
];

/* Avis affichés par défaut (avant ceux laissés par les clients) */
const DEFAULT_REVIEWS = [
  {
    name: "Sophie L.",
    rating: 5,
    text: "Les meilleures pizzas de Mons ! Pâte fine et croustillante, produits frais. Je recommande la Celeste.",
    date: "2026-05-12",
  },
  {
    name: "Karim B.",
    rating: 5,
    text: "Le Panuozzo Mortadella est une tuerie. Service rapide et accueil chaleureux.",
    date: "2026-04-28",
  },
  {
    name: "Élodie V.",
    rating: 4,
    text: "Très bonnes pâtes carbonara, portions généreuses. Parking un peu compliqué le soir.",
    date: "2026-03-19",
  },
];
