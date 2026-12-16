export type Project = {
  id: string;
  title: string;
  tag: string;
  location: string;
  note: string;
  before: string;
  after: string;
  thumb: string;
  published: boolean;
  sortOrder: number;
};

/**
 * Shown until the client connects Supabase and publishes their own projects.
 * Once Supabase is configured, the live list comes from the database instead.
 */
export const defaultProjects: Project[] = [
  {
    id: "default-living-room",
    title: "Living room reset",
    tag: "Deep clean",
    location: "Lagos",
    note: "Post-renovation clutter cleared, floors cleaned and every surface wiped down.",
    before: "/images/results/living-room-before.webp",
    after: "/images/results/living-room-after.webp",
    thumb: "/images/results/living-room-thumb.webp",
    published: true,
    sortOrder: 1,
  },
  {
    id: "default-toilet",
    title: "Toilet restoration",
    tag: "Bathroom",
    location: "Lagos",
    note: "Heavy staining lifted from the bowl, seat and surrounding tiles.",
    before: "/images/results/toilet-before.webp",
    after: "/images/results/toilet-after.webp",
    thumb: "/images/results/toilet-thumb.webp",
    published: true,
    sortOrder: 2,
  },
  {
    id: "default-shower",
    title: "Shower deep clean",
    tag: "Bathroom",
    location: "Lagos",
    note: "Grime and build-up removed from the tray, tiles and glass.",
    before: "/images/results/shower-before.webp",
    after: "/images/results/shower-after.webp",
    thumb: "/images/results/shower-thumb.webp",
    published: true,
    sortOrder: 3,
  },
  {
    id: "default-post-construction",
    title: "Post-construction clean",
    tag: "Post-build",
    location: "Lagos",
    note: "Paint splatter and builder's dust removed from the door, cabinet and floor.",
    before: "/images/results/post-construction-before.webp",
    after: "/images/results/post-construction-after.webp",
    thumb: "/images/results/post-construction-thumb.webp",
    published: true,
    sortOrder: 4,
  },
  {
    id: "default-site-bathroom",
    title: "Site clean-up",
    tag: "Post-build",
    location: "Lagos",
    note: "Debris cleared and every surface scrubbed after renovation work.",
    before: "/images/results/site-bathroom-before.webp",
    after: "/images/results/site-bathroom-after.webp",
    thumb: "/images/results/site-bathroom-thumb.webp",
    published: true,
    sortOrder: 5,
  },
  {
    id: "default-kitchen-post-construction",
    title: "Kitchen post-construction clean",
    tag: "Post-build",
    location: "Lagos",
    note: "Builder's dust and debris cleared throughout — protective cabinet film removed, island and floors left spotless.",
    before: "/images/results/kitchen-before.webp",
    after: "/images/results/kitchen-after.webp",
    thumb: "/images/results/kitchen-thumb.webp",
    published: true,
    sortOrder: 6,
  },
  {
    id: "default-paving-pressure-wash",
    title: "Paving pressure wash",
    tag: "Exterior",
    location: "Lagos",
    note: "Dirt, algae and loose debris pressure-washed from the interlocking paving.",
    before: "/images/results/paving-before.webp",
    after: "/images/results/paving-after.webp",
    thumb: "/images/results/paving-thumb.webp",
    published: true,
    sortOrder: 7,
  },
];
