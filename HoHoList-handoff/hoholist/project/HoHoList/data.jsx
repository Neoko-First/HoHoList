/* global window */

const GIFT_IDEAS = [
  { id: 1, name: "Mug céramique \"Joyeux Noël\"", price: "14,90 €", kind: "mug", badge: "tendance", merchant: "Maison Hiver" },
  { id: 2, name: "Coffret bougies parfumées épicées", price: "24,00 €", kind: "candle", badge: "coup", merchant: "Lumière & Co" },
  { id: 3, name: "Roman best-seller de l'année", price: "19,90 €", kind: "book", badge: null, merchant: "Librairie du Nord" },
  { id: 4, name: "Chaussettes de Noël (lot de 3)", price: "12,50 €", kind: "socks", badge: "coup", merchant: "Cozy Feet" },
  { id: 5, name: "Mini sapin de bureau à décorer", price: "16,90 €", kind: "plant", badge: "tendance", merchant: "Vert Maison" },
  { id: 6, name: "Coffret cadeau gourmand chocolat", price: "29,90 €", kind: "gift", badge: null, merchant: "Cacao Doré" },
];

const PARTICIPANTS_SEED = [
  { id: "p1", name: "Camille Martin", email: "camille@email.fr" },
  { id: "p2", name: "Lucas Petit", email: "lucas@email.fr" },
  { id: "p3", name: "Inès Robert", email: "ines@email.fr" },
  { id: "p4", name: "Théo Bernard", email: "theo@email.fr" },
  { id: "p5", name: "Sarah Dubois", email: "sarah@email.fr" },
];

const GROUP_SEED = {
  name: "Noël chez les Martin",
  budget: "30",
  deadline: "2025-12-20",
  code: "HOHO-7K2P",
};

/* the person you drew */
const DRAW_TARGET = { name: "Inès Robert", hint: "Adore le thé, les plantes et la lecture au coin du feu." };

const WISHLIST_SEED = [
  { id: "w1", title: "Théière en fonte japonaise", url: "https://exemple.fr/theiere", price: "35", priority: 5 },
  { id: "w2", title: "Plaid en laine douce (gris)", url: "https://exemple.fr/plaid", price: "28", priority: 4 },
  { id: "w3", title: "Carnet de notes relié cuir", url: "", price: "18", priority: 2 },
];

window.HOHO_DATA = { GIFT_IDEAS, PARTICIPANTS_SEED, GROUP_SEED, DRAW_TARGET, WISHLIST_SEED };
