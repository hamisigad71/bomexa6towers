import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";
import p4 from "@/assets/bomexa14.png";
import p5 from "@/assets/property-5.jpg";
import p6 from "@/assets/property-6.jpg";
import b1 from "@/assets/bomexa2026501.png";
import b2 from "@/assets/bomexa2026502.png";
import b3 from "@/assets/bomexa2026503.png";
import b4 from "@/assets/bomexa2026504.png";

export type Property = {
  slug: string;
  name: string;
  location: string;
  price: string;
  roi: string;
  status: "Selling" | "Pre-launch" | "Construction" | "Ready";
  type: string;
  beds: number;
  image: string;
  tag?: string;
};

export const properties: Property[] = [
  { slug: "studio-bomexa-6-towers", name: "Studio Apartment", location: "Ruiru, Nairobi", price: "KES 2.99M", roi: "10.77%", status: "Selling", type: "Studio", beds: 0, image: b4, tag: "Group Invest" },
  { slug: "one-bedroom-bomexa-6-towers", name: "1 Bedroom Apartment", location: "Ruiru, Nairobi", price: "KES 4.85M", roi: "9.31%", status: "Selling", type: "1 Bedroom", beds: 1, image: b3, tag: "Hot" },
  { slug: "two-bedroom-bomexa-6-towers", name: "2 Bedroom Apartment", location: "Ruiru, Nairobi", price: "KES 6.9M", roi: "9.11%", status: "Selling", type: "2 Bedroom", beds: 2, image: b2, tag: "Featured" },
  { slug: "azure-heights-units", name: "Bomexa 6 Towers", location: "Ruiru, Nairobi", price: "KES 12.5M", roi: "11.8%", status: "Ready", type: "Apartment", beds: 2, image: b1 },
];
