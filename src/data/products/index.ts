import { walkingSafetyProducts } from "./walking-safety";
import { feedingHydration } from "./feeding-hydration";
import { comfortSleep } from "./comfort-sleep";
import { cleanCare } from "./clean-care";
import { toys } from "./toys";

export type ProductColor = {
  name: string;
  value: string;
  image?: string;
};

type ProductModel = {
  id: string | number;
  name: string;
  price: number;
  image?: string;
  description?: string;
  colors?: ProductColor[];
};

type Product = {
  id: string | number;
  slug: string;
  name: string;
  price?: number;
  image?: string;
  description?: string;
  models?: ProductModel[];
  details?: string[];
};

type ProductCategory = {
  title: string;
  slug: string;
  description: string;
  image: string;
  products: Product[];
};

export const productCategories: ProductCategory[] = [
  {
    title: "Walking & Safety",
    slug: "walking-safety",
    description: "Collars, leashes, harnesses and more.",
    image: "/images/services/walk.png",
    products: walkingSafetyProducts,
  },
  feedingHydration,
  comfortSleep,
  cleanCare,
  toys,
];