export type Category =
  | "Restaurant"
  | "Bar & Cocktails"
  | "Bubble Tea"
  | "Boulangerie"
  | "Crémerie"
  | "Shisha";

export type Badge = "Signature" | "Végétarien" | "Épicé";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image: string;
  badges?: Badge[];
}

export const CATEGORIES: Category[] = [
  "Restaurant",
  "Bar & Cocktails",
  "Bubble Tea",
  "Boulangerie",
  "Crémerie",
  "Shisha",
];

export const MENU_ITEMS: MenuItem[] = [
  { id: "r1", name: "Brochettes de crevettes grillées", description: "Crevettes marinées aux herbes, sauce maison", category: "Restaurant", price: 5500, badges: ["Signature"], image: "https://images.unsplash.com/photo-1625944525533-473f1b3d9684?w=800&q=80" },
  { id: "r2", name: "Poulet yassa premium", description: "Poulet mariné au citron, oignons confits", category: "Restaurant", price: 6500, badges: ["Signature"], image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80" },
  { id: "r3", name: "Riz sauté aux légumes", description: "Riz parfumé, légumes croquants de saison", category: "Restaurant", price: 3500, badges: ["Végétarien"], image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80" },
  { id: "r4", name: "Brochettes de bœuf", description: "Bœuf tendre grillé au feu de bois", category: "Restaurant", price: 5000, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80" },
  { id: "r5", name: "Salade fraîcheur avocat", description: "Avocat, tomates cerises, vinaigrette agrumes", category: "Restaurant", price: 3000, badges: ["Végétarien"], image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80" },
  { id: "r6", name: "Tiep bou dien royal", description: "Riz au poisson, légumes braisés", category: "Restaurant", price: 7000, badges: ["Signature"], image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80" },

  { id: "b1", name: "Mojito classique", description: "Rhum blanc, menthe fraîche, citron vert", category: "Bar & Cocktails", price: 3000, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80" },
  { id: "b2", name: "Pina Colada", description: "Rhum, ananas frais, lait de coco", category: "Bar & Cocktails", price: 3500, image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=800&q=80" },
  { id: "b3", name: "Gin Tonic Citrus", description: "Gin premium, tonic, agrumes", category: "Bar & Cocktails", price: 2500, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80" },
  { id: "b4", name: "Bière locale (Flag)", description: "Servie bien fraîche", category: "Bar & Cocktails", price: 1200, image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80" },
  { id: "b5", name: "Cocktail Savania Signature", description: "Création maison aux fruits tropicaux", category: "Bar & Cocktails", price: 4000, badges: ["Signature"], image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80" },

  { id: "bt1", name: "Bubble Tea Taro", description: "Thé au taro, perles tapioca", category: "Bubble Tea", price: 2500, image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=800&q=80" },
  { id: "bt2", name: "Bubble Tea Fraise", description: "Lait, fraises fraîches, perles", category: "Bubble Tea", price: 2500, image: "https://images.unsplash.com/photo-1592318951566-aaaad24ee4f1?w=800&q=80" },
  { id: "bt3", name: "Bubble Tea Matcha", description: "Matcha japonais, lait, perles", category: "Bubble Tea", price: 2800, badges: ["Signature"], image: "https://images.unsplash.com/photo-1545518514-ce8448f542b3?w=800&q=80" },

  { id: "bo1", name: "Croissant au beurre", description: "Pur beurre, feuilletage artisanal", category: "Boulangerie", price: 800, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80" },
  { id: "bo2", name: "Pain au chocolat", description: "Chocolat noir, feuilletage doré", category: "Boulangerie", price: 900, image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=800&q=80" },
  { id: "bo3", name: "Club sandwich", description: "Poulet, bacon, œuf, crudités", category: "Boulangerie", price: 2500, image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=800&q=80" },

  { id: "c1", name: "Boule de glace vanille", description: "Glace artisanale Madagascar", category: "Crémerie", price: 600, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80" },
  { id: "c2", name: "Coupe 3 boules", description: "3 parfums au choix", category: "Crémerie", price: 1500, image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=800&q=80" },
  { id: "c3", name: "Sundae chocolat", description: "Glace, chocolat chaud, chantilly", category: "Crémerie", price: 2000, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&q=80" },

  { id: "s1", name: "Shisha Menthe", description: "Tabac premium, charbon naturel", category: "Shisha", price: 8000, image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800&q=80" },
  { id: "s2", name: "Shisha Pomme", description: "Saveur pomme intense", category: "Shisha", price: 8000, image: "https://images.unsplash.com/photo-1614777735430-3aebb0a14eb4?w=800&q=80" },
  { id: "s3", name: "Shisha Double Pomme", description: "Double pomme orientale", category: "Shisha", price: 9000, badges: ["Signature"], image: "https://images.unsplash.com/photo-1559717865-a99cac1c95d8?w=800&q=80" },
];
