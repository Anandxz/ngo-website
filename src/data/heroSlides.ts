export interface HeroSlide {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  fallbackSrc: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "quality-education",
    title: "Quality Education",
    imageSrc: "",
    imageAlt: "Children learning together in a classroom",
    fallbackSrc: ""
  },
  {
    id: "disaster-risk-reduction",
    title: "Disaster Risk Reduction and NRM",
    imageSrc: "",
    imageAlt: "Community volunteers working on disaster preparedness",
    fallbackSrc: ""
  },
  {
    id: "empowering-communities",
    title: "Empowering Communities",
    imageSrc: "",
    imageAlt: "Community group meeting outdoors",
    fallbackSrc: ""
  },
  {
    id: "health-livelihood",
    title: "Health and Livelihood",
    imageSrc: "",
    imageAlt: "Healthcare and livelihood support activity",
    fallbackSrc: ""
  },
  {
    id: "women-leadership",
    title: "Women Leadership",
    imageSrc: "",
    imageAlt: "Women leaders participating in a community session",
    fallbackSrc: ""
  }
];
