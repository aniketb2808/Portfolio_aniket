export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  score?: string;
  details?: string[];
  focus?: string;
}

export const education: EducationItem[] = [
  {
    id: "mca",
    degree: "MCA",
    field: "Master of Computer Applications",
    institution: "KIT's IMER",
    location: "Kolhapur",
    startDate: "2024",
    endDate: "2026",
    score: "CGPA 7.92",
    focus: "Advanced Software Development & System Design",
    details: [
      "Specialized coursework in Web Development, Database Systems, and Software Architecture",
      "Developed full-stack applications as part of curriculum",
      "Engaged in research & industry-ready project development",
    ],
  },
  {
    id: "bsc",
    degree: "B.Sc.",
    field: "Chemistry",
    institution: "The New College",
    location: "Kolhapur",
    startDate: "2021",
    endDate: "2024",
    score: "67.36%",
  },
  {
    id: "hsc",
    degree: "HSC",
    field: "Science",
    institution: "Sou. S. M. Lohiya Jr. College",
    location: "Kolhapur",
    startDate: "2018",
    endDate: "2020",
    score: "61.08%",
  },
  {
    id: "ssc",
    degree: "SSC",
    field: "General",
    institution: "Private High School",
    location: "Kolhapur",
    startDate: "2017",
    endDate: "2018",
    score: "72.60%",
  },
];
