export interface Interest {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

export const interests: Interest[] = [
  {
    id: "drawing",
    name: "Drawing",
    description: "Exploring visual creativity and design through art",
  },
  {
    id: "event-management",
    name: "Event Management",
    description: "Organizing and coordinating meaningful experiences",
  },
  {
    id: "travelling",
    name: "Travelling & Exploring",
    description: "Discovering new places and experiencing different cultures",
  },
];
