export type ProjectCard = {
  slug: string;
  title: string;
  img: string;
  blurb: string;
};

export const PROJECTS: ProjectCard[] = [
  {
    slug: "force-space",
    title: "Object-based Force-space Learning",
    img: "/fs-hero.jpg",
    blurb: "Robot-agnostic policies; sim→real (Spot/UR5/Panda/Kinova).",
  },
  {
    slug: "neurosymbolic-open-world",
    title: "Neurosymbolic Systems for Open-world Novelty Handling",
    img: "/ns-hero.jpg",
    blurb: "Reasoning + RL for novelty detection, adaptation, and recovery.",
  },
  {
    slug: "open-world-benchmarks",
    title: "Domains for Open-world Benchmarking",
    img: "/ng-hero.jpg",
    blurb: "NovelGym and evaluation suites for hybrid planning+RL agents.",
  },
];
