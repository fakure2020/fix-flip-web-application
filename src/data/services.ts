export const services = [
  {
    id: 1,
    title: "Plumbing",
    description: "Expert plumbing services including repairs, installations, and maintenance.",
    price: "$75/hour",
  },
  {
    id: 2,
    title: "Electrical",
    description: "Professional electrical services for installations, repairs, and upgrades.",
    price: "$85/hour",
  },
  {
    id: 3,
    title: "Carpentry",
    description: "Custom carpentry services for furniture, cabinets, and home improvements.",
    price: "$80/hour",
  },
  {
    id: 4,
    title: "Painting",
    description: "Interior and exterior painting services to refresh your home.",
    price: "$70/hour",
  },
  {
    id: 5,
    title: "Drywall Repair",
    description: "Fast and efficient drywall repair services for any damage.",
    price: "$65/hour",
  },
  {
    id: 6,
    title: "Landscaping",
    description: "Comprehensive landscaping services to enhance your outdoor space.",
    price: "$90/hour",
  },
];




export type Service = {
  id: string;
  title: string;
  short: string;
  thumb: string;
  image: string;
  gallery?: string[];
  alt: string;
};

export const services: Service[] = [
  {
    id: "flooring",
    title: "Flooring",
    short: "Installation & repair for hardwood, laminate and tile.",
    thumb: "/images/services/flooring/thumbs/floor-01-400.jpg",
    image: "/images/services/flooring/webp/floor-01-800.webp",
    gallery: [
      "/images/services/flooring/webp/floor-01-800.webp",
      "/images/services/flooring/webp/floor-02-800.webp"
    ],
    alt: "Finished hardwood floor"
  },
  {
    id: "tile",
    title: "Tile & Grout",
    short: "Kitchen and bathroom tile installation and repair.",
    thumb: "/images/services/tile/thumbs/tile-01-400.jpg",
    image: "/images/services/tile/webp/tile-01-800.webp",
    gallery: ["/images/services/tile/webp/tile-01-800.webp"],
    alt: "Tile floor closeup"
  },
  {
    id: "wallpaper",
    title: "Wallpaper",
    short: "Wallpaper removal and installation.",
    thumb: "/images/services/wallpaper/thumbs/wallpaper-01-400.jpg",
    image: "/images/services/wallpaper/webp/wallpaper-01-800.webp",
    alt: "Patterned wallpaper"
  },
  {
    id: "drywall",
    title: "Drywall",
    short: "Patching, hanging and finishing drywall.",
    thumb: "/images/services/drywall/thumbs/drywall-01-400.jpg",
    image: "/images/services/drywall/webp/drywall-01-800.webp",
    alt: "Drywall repair"
  },
  {
    id: "electrical",
    title: "Electrical (small jobs)",
    short: "Outlet, switch, fixture installation and troubleshooting.",
    thumb: "/images/services/electrical/thumbs/electrical-01-400.jpg",
    image: "/images/services/electrical/webp/electrical-01-800.webp",
    alt: "Electrical outlet and wiring"
  },
  {
    id: "plumbing",
    title: "Plumbing (small jobs)",
    short: "Faucet, toilet, minor leak repairs and appliance hookups.",
    thumb: "/images/services/plumbing/thumbs/plumbing-01-400.jpg",
    image: "/images/services/plumbing/webp/plumbing-01-800.webp",
    alt: "Plumbing fixture"
  },
  {
    id: "appliances",
    title: "Appliance Installation",
    short: "Install ranges, dishwashers, washers/dryers and more.",
    thumb: "/images/services/appliances/thumbs/appliances-01-400.jpg",
    image: "/images/services/appliances/webp/appliances-01-800.webp",
    alt: "Installed kitchen appliance"
  },
  {
    id: "doors-windows",
    title: "Doors & Windows",
    short: "Installation, repair and weatherstripping.",
    thumb: "/images/services/doors-windows/thumbs/doors-01-400.jpg",
    image: "/images/services/doors-windows/webp/doors-01-800.webp",
    alt: "New door installation"
  },
  {
    id: "backyard",
    title: "Backyard Path",
    short: "Path and small hardscape installation.",
    thumb: "/images/services/backyard/thumbs/path-01-400.jpg",
    image: "/images/services/backyard/webp/path-01-800.webp",
    alt: "Backyard stone path"
  },
  {
    id: "fence",
    title: "Fence",
    short: "Fence installation and repair.",
    thumb: "/images/services/fence/thumbs/fence-01-400.jpg",
    image: "/images/services/fence/webp/fence-01-800.webp",
    alt: "Wooden fence"
  },
  {
    id: "painting",
    title: "Painting",
    short: "Interior and exterior painting with clean prep and finish.",
    thumb: "/images/services/painting/thumbs/painting-01-400.jpg",
    image: "/images/services/painting/webp/painting-01-800.webp",
    alt: "Paint roller and fresh wall"
  },
  {
    id: "bathroom",
    title: "Bathroom Remodeling",
    short: "Partial and full bathroom remodels, fixtures and tile.",
    thumb: "/images/services/bathroom/thumbs/bath-01-400.jpg",
    image: "/images/services/bathroom/webp/bath-01-800.webp",
    alt: "Remodeled bathroom"
  }
];