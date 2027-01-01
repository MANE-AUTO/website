export interface HeroSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
  /** CSS object-position: which part of the photo to keep when cropped */
  position?: string;
}

/** Homepage photos, in order. Landscape photos about 1400px wide work best. */
export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/workshop/workshop-yard.jpg",
    alt: "Musibau Azeez Nigeria Enterprises workshop yard in Yaba, Lagos, with sedans, SUVs and staff buses",
    title: "32 Imam Raimi Street, Yaba, Lagos",
    caption: "Cars, SUVs and staff buses in our yard",
    position: "center 85%",
  },
  {
    src: "/images/workshop/staff-bus.jpg",
    alt: "Toyota Coaster staff bus at the Musibau Azeez Nigeria Enterprises workshop",
    title: "Corporate Fleet Maintenance",
    caption: "Staff buses, SUVs and executive sedans",
    position: "center 65%",
  },
];
