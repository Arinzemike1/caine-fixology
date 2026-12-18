import {
  AirVent,
  BatteryCharging,
  Blend,
  Camera,
  Cctv,
  CookingPot,
  Coffee,
  Cpu,
  Drone,
  Fan,
  Flame,
  Fuel,
  Gamepad2,
  GlassWater,
  Headphones,
  Laptop,
  Microwave,
  Monitor,
  Printer,
  Projector,
  Refrigerator,
  Router,
  Shirt,
  ShowerHead,
  Smartphone,
  Snowflake,
  Speaker,
  Tablet,
  Tv,
  Watch,
  WashingMachine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type CategoryGroup =
  | "Phones & computers"
  | "Home appliances"
  | "Kitchen"
  | "Entertainment"
  | "Power"
  | "Other";

export type Category = {
  slug: string;
  name: string;
  group: CategoryGroup;
  icon: LucideIcon;
  /** Example shown inside the "brand & model" box. */
  modelExample: string;
  /** Extra words people might search for. */
  keywords?: string[];
};

export const CATEGORY_GROUPS: CategoryGroup[] = [
  "Phones & computers",
  "Home appliances",
  "Kitchen",
  "Entertainment",
  "Power",
  "Other",
];

/**
 * Everything a customer can ask to have fixed. Order here is the order on the page.
 * To add a new item, copy one entry and give it a unique `slug`.
 */
export const CATEGORIES: Category[] = [
  // Phones & computers
  { slug: "phones", name: "Phones", group: "Phones & computers", icon: Smartphone, modelExample: "iPhone 13 Pro, Samsung Galaxy S23, Tecno Camon 20", keywords: ["mobile", "iphone", "android", "screen", "battery"] },
  { slug: "tablets", name: "Tablets", group: "Phones & computers", icon: Tablet, modelExample: "iPad Air (5th gen), Samsung Galaxy Tab S8", keywords: ["ipad", "tab"] },
  { slug: "laptops", name: "Laptops", group: "Phones & computers", icon: Laptop, modelExample: "MacBook Air M1, HP EliteBook 840 G5", keywords: ["macbook", "notebook", "computer"] },
  { slug: "desktops", name: "Desktop computers", group: "Phones & computers", icon: Cpu, modelExample: "iMac 24\", Dell OptiPlex 7090, custom build", keywords: ["pc", "imac", "computer", "cpu"] },
  { slug: "monitors", name: "Monitors", group: "Phones & computers", icon: Monitor, modelExample: "Dell P2422H, LG UltraGear 27\"", keywords: ["screen", "display"] },
  { slug: "printers", name: "Printers & scanners", group: "Phones & computers", icon: Printer, modelExample: "HP LaserJet Pro M404, Canon PIXMA G3411", keywords: ["scanner", "photocopier"] },
  { slug: "smartwatches", name: "Smartwatches", group: "Phones & computers", icon: Watch, modelExample: "Apple Watch Series 8, Galaxy Watch 5", keywords: ["watch", "fitness tracker"] },
  { slug: "routers", name: "Routers & Wi‑Fi", group: "Phones & computers", icon: Router, modelExample: "MTN 5G router, TP-Link Archer C6", keywords: ["modem", "mifi", "internet", "wifi"] },

  // Home appliances
  { slug: "air-conditioners", name: "Air conditioners", group: "Home appliances", icon: AirVent, modelExample: "LG Dual Inverter 1.5HP, Hisense split unit", keywords: ["ac", "aircon", "split unit", "cooling"] },
  { slug: "fridges", name: "Fridges", group: "Home appliances", icon: Refrigerator, modelExample: "LG GN-B392, Hisense 350L double door", keywords: ["refrigerator", "fridge"] },
  { slug: "freezers", name: "Deep freezers", group: "Home appliances", icon: Snowflake, modelExample: "Haier Thermocool 200L chest freezer", keywords: ["chest freezer", "freezer"] },
  { slug: "washing-machines", name: "Washing machines", group: "Home appliances", icon: WashingMachine, modelExample: "Samsung 7kg front loader, LG twin tub", keywords: ["washer", "dryer", "laundry"] },
  { slug: "water-dispensers", name: "Water dispensers", group: "Home appliances", icon: GlassWater, modelExample: "Nexus top-load dispenser", keywords: ["dispenser", "water cooler"] },
  { slug: "water-heaters", name: "Water heaters", group: "Home appliances", icon: ShowerHead, modelExample: "Ariston 30L, instant shower heater", keywords: ["geyser", "heater", "shower"] },
  { slug: "fans", name: "Fans", group: "Home appliances", icon: Fan, modelExample: "Ox standing fan, ceiling fan, rechargeable fan", keywords: ["standing fan", "ceiling fan"] },
  { slug: "irons", name: "Pressing irons", group: "Home appliances", icon: Shirt, modelExample: "Philips steam iron", keywords: ["iron", "steam"] },

  // Kitchen
  { slug: "microwaves", name: "Microwaves & ovens", group: "Kitchen", icon: Microwave, modelExample: "Samsung 23L microwave, electric oven", keywords: ["oven", "toaster oven"] },
  { slug: "cookers", name: "Cookers & gas hobs", group: "Kitchen", icon: Flame, modelExample: "Maxi 4-burner gas cooker", keywords: ["stove", "gas", "hob", "burner"] },
  { slug: "small-kitchen", name: "Blenders & small appliances", group: "Kitchen", icon: Blend, modelExample: "Kenwood blender, air fryer, kettle", keywords: ["blender", "air fryer", "kettle", "toaster", "juicer"] },
  { slug: "coffee-machines", name: "Coffee machines", group: "Kitchen", icon: Coffee, modelExample: "Nespresso Vertuo, De'Longhi Dedica", keywords: ["espresso", "coffee maker"] },
  { slug: "rice-cookers", name: "Rice & pressure cookers", group: "Kitchen", icon: CookingPot, modelExample: "Instant Pot Duo, Binatone rice cooker", keywords: ["pressure cooker", "slow cooker"] },

  // Entertainment
  { slug: "tvs", name: "TVs", group: "Entertainment", icon: Tv, modelExample: "Samsung 55\" Crystal UHD, LG OLED C2", keywords: ["television", "smart tv", "led", "oled"] },
  { slug: "sound-systems", name: "Sound systems", group: "Entertainment", icon: Speaker, modelExample: "LG home theatre, JBL PartyBox, soundbar", keywords: ["home theatre", "speaker", "soundbar", "amplifier"] },
  { slug: "gaming-consoles", name: "Gaming consoles", group: "Entertainment", icon: Gamepad2, modelExample: "PlayStation 5, Xbox Series X, Nintendo Switch", keywords: ["ps5", "ps4", "xbox", "playstation", "controller"] },
  { slug: "headphones", name: "Headphones & earbuds", group: "Entertainment", icon: Headphones, modelExample: "AirPods Pro, Sony WH-1000XM4", keywords: ["airpods", "earphones", "headset"] },
  { slug: "cameras", name: "Cameras", group: "Entertainment", icon: Camera, modelExample: "Canon EOS 250D, Sony A7 III, GoPro Hero 11", keywords: ["dslr", "lens", "gopro"] },
  { slug: "projectors", name: "Projectors", group: "Entertainment", icon: Projector, modelExample: "Epson EB-X51, mini LED projector", keywords: ["beamer"] },
  { slug: "drones", name: "Drones", group: "Entertainment", icon: Drone, modelExample: "DJI Mini 3 Pro", keywords: ["dji"] },

  // Power
  { slug: "inverters-solar", name: "Inverters & solar", group: "Power", icon: BatteryCharging, modelExample: "Luminous 3.5kVA, Felicity 5kVA, solar panels", keywords: ["inverter", "solar", "battery", "ups"] },
  { slug: "generators", name: "Generators", group: "Power", icon: Fuel, modelExample: "Sumec Firman SPG 3000, Elepaq 7.5kVA", keywords: ["gen", "generator", "petrol"] },
  { slug: "stabilizers", name: "Stabilizers & UPS", group: "Power", icon: Zap, modelExample: "Century 5kVA stabilizer, APC UPS", keywords: ["voltage", "ups", "surge"] },

  // Other
  { slug: "cctv", name: "CCTV & security", group: "Other", icon: Cctv, modelExample: "Hikvision 4-camera kit, video doorbell", keywords: ["camera", "doorbell", "security", "intercom"] },
  { slug: "other", name: "Something else", group: "Other", icon: Wrench, modelExample: "Tell us the brand and model", keywords: ["other"] },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<string, Category>;

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_BY_SLUG[slug];
}

export function searchCategories(query: string): Category[] {
  const q = query.trim().toLowerCase();
  if (!q) return CATEGORIES;
  return CATEGORIES.filter((c) =>
    [c.name, c.group, ...(c.keywords ?? [])].some((s) => s.toLowerCase().includes(q)),
  );
}
