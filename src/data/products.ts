export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  scentProfile: string;
  image: string;
}

export const mockProducts: Product[] = [
  {
    id: "prod_jasmine_6oz",
    name: "Jasmine",
    description:
      "A fresh, floral scent that fills the room without being overpowering. Perfect for unwinding after a long day.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Sweet • Floral • Calming",
    image: "/jasmine.png",
  },
  {
    id: "prod_golden_orange_6oz",
    name: "Golden Orange",
    description:
      "Bright, citrusy, and super uplifting. This is our go-to candle for lazy Sunday mornings.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Citrus • Bright • Fresh",
    image: "/orange.png",
  },
  {
    id: "prod_velvet_rose_6oz",
    name: "Velvet Rose",
    description:
      "Deep, rich rose blended perfectly with the natural sweet scent of pure beeswax.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Rich • Romantic • Earthy",
    image: "/rose.png",
  },
  {
    id: "prod_jasmine_2oz",
    name: "Jasmine (Travel Tin)",
    description:
      "Our classic Jasmine scent in a smaller 2oz tin. Great for smaller rooms or throwing in your bag when traveling.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Sweet • Floral • Calming",
    image: "/jasmine.png",
  },
  {
    id: "prod_golden_orange_2oz",
    name: "Golden Orange (Travel Tin)",
    description:
      "The same bright and citrusy kick, packed into a convenient 2oz tin.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Citrus • Bright • Fresh",
    image: "/orange.png",
  },
  {
    id: "prod_velvet_rose_2oz",
    name: "Velvet Rose (Travel Tin)",
    description:
      "Our rich rose scent in a 2oz tin. A great way to test the scent before grabbing the larger jar.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Rich • Romantic • Earthy",
    image: "/rose.png",
  },
];