export type CourseTopic = {
  id: number;
  title: string;
  slug: string;
  status: 'available' | 'planned';
  duration: string;
  summary: string;
};

export type SupportCard = {
  title: string;
  icon: string;
  items: string[];
};

export type SlideSection = {
  label: string;
  title: string;
  eyebrow: string;
  icon: string;
  objective: string;
  narrative: string[];
  bullets: string[];
  summaryLine: string;
  reflectionQuestion: string;
  practicalNote?: {
    title: string;
    description: string;
    reference?: string;
  };
  callout?: string;
};
