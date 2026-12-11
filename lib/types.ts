export type ChildProfile = {
  id: string;
  name: string;
  ageRange: string;
  status: "Active" | "Inactive" | "Review";
  observationCount: number;
  createdAt: string;
};

export type BehavioralObservation = {
  id: string;
  childId: string;
  date: string;
  time: string;
  category:
    | "Communication"
    | "Social Interaction"
    | "Daily Living Skills"
    | "Learning and Engagement"
    | "Other";
  behavior: string;
  antecedent: string;
  consequence: string;
  notes: string;
  createdAt: string;
};
