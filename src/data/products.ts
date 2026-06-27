import { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    name: "Heidelberg Ink Roller Set",
    description:
      "Complete set of OEM-quality ink rollers for Heidelberg Speedmaster 74. Includes form rollers, distributor rollers, and oscillating rollers. Made from high-quality rubber compound for consistent ink transfer.",
    price: 45000,
    category: "Rollers",
    machineType: "Heidelberg",
    image: "roller",
    inStock: true,
    sku: "HD-INK-74-SET",
  },
  {
    id: "2",
    name: "Offset Dampening System",
    description:
      "Alcotype dampening system compatible with most offset machines. Includes water rollers, chrome rollers, and adjustment mechanisms. Ensures precise water-ink balance for sharp prints.",
    price: 28000,
    category: "Dampening",
    machineType: "Universal",
    image: "dampening",
    inStock: true,
    sku: "DAMP-UNI-001",
  },
  {
    id: "3",
    name: "Electronic Control Panel Board",
    description:
      "Replacement control panel board for Komori Lithrone series. Features modern touch interface, upgraded processor, and extended warranty. Plug-and-play installation with technical support.",
    price: null,
    category: "Electronics",
    machineType: "Komori",
    image: "electronics",
    inStock: true,
    sku: "CTRL-KOM-LT",
  },
  {
    id: "4",
    name: "Cylinder Bearing Set",
    description:
      "High-precision cylinder bearings for printing cylinders. Suitable for Heidelberg, Roland, and Komori machines. Made from hardened steel with extended lifespan.",
    price: 18500,
    category: "Bearings",
    machineType: "Universal",
    image: "bearing",
    inStock: true,
    sku: "BRG-CYL-001",
  },
  {
    id: "5",
    name: "Sheet Feeder Gripper Bar",
    description:
      "Replacement gripper bar assembly for Heidelberg GTO and Speedmaster series. Includes gripper fingers, springs, and mounting hardware. Precision-machined for accurate sheet handling.",
    price: 12000,
    category: "Feeders",
    machineType: "Heidelberg",
    image: "feeder",
    inStock: false,
    sku: "GRIP-HD-GTO",
  },
  {
    id: "6",
    name: "Delivery Chain Assembly",
    description:
      "Complete delivery chain assembly with sprockets and guides. Compatible with Roland 700 series. Heavy-duty construction for reliable sheet delivery.",
    price: 35000,
    category: "Delivery",
    machineType: "Roland",
    image: "chain",
    inStock: true,
    sku: "DEL-ROL-700",
  },
];

export const productCategories = [
  "All",
  "Rollers",
  "Electronics",
  "Bearings",
  "Feeders",
  "Dampening",
  "Delivery",
];

export const machineTypes = [
  "All",
  "Heidelberg",
  "Komori",
  "Roland",
  "Mitsubishi",
  "Universal",
];