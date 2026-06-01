export interface SavaniaEvent {
  id: string;
  name: string;
  type: string;
  date: string;
  time: string;
  price: number;
  image: string;
  description: string;
  soldOut?: boolean;
}

export const EVENTS: SavaniaEvent[] = [
  {
    id: "e1",
    name: "Sunset Rooftop Sessions",
    type: "DJ Set",
    date: "2026-06-12",
    time: "19h00 - 02h00",
    price: 5000,
    image: "https://images.unsplash.com/photo-1574391884720-bbc049ec09ad?w=1200&q=80",
    description: "Coucher de soleil, cocktails signature et DJ set lounge sur le rooftop.",
  },
  {
    id: "e2",
    name: "Afro House Night",
    type: "Soirée",
    date: "2026-06-20",
    time: "22h00 - 04h00",
    price: 10000,
    image: "https://images.unsplash.com/photo-1571266028243-d220c6a9b9c4?w=1200&q=80",
    description: "Les meilleurs DJs Afro House de Lomé pour une nuit explosive.",
  },
  {
    id: "e3",
    name: "Live Jazz Brunch",
    type: "Brunch",
    date: "2026-06-29",
    time: "11h00 - 16h00",
    price: 15000,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
    description: "Brunch gourmand au bord de la piscine accompagné d'un trio jazz live.",
  },
];
