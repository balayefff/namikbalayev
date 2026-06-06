import fs from "fs";
import path from "path";

export type RestaurantInfo = {
  name: string;
  tagline: string;
  about: string;
  philosophy: string;
  address: string;
  hours: string;
  contact: string;
  mapEmbedUrl: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  description: string;
};

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: string;
  image: string;
  featured: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type RestaurantContent = {
  info: RestaurantInfo;
  menuCategories: MenuCategory[];
  menuItems: MenuItem[];
  gallery: GalleryItem[];
};

const dataPath = path.join(process.cwd(), "data", "content.json");

export const readContent = (): RestaurantContent => {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw) as RestaurantContent;
};

export const writeContent = (content: RestaurantContent): void => {
  fs.writeFileSync(dataPath, JSON.stringify(content, null, 2));
};
