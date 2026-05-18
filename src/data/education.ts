export type EducationItem = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Science (B.S.)",
    field: "Electrical Engineering",
    institution: "Lahore, Pakistan",
    period: "Graduated",
    location: "Lahore, Pakistan",
    highlights: [
      "Embedded systems & IoT",
      "Industrial automation",
      "Software engineering & web development",
      "Electronics & PCB design fundamentals",
    ],
  },
];
