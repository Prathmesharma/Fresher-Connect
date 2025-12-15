export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  salary: string;
  postedAt: string;
  description: string;
  requirements: string[];
  logo: string;
  category: string;
}

export const JOBS: Job[] = [
  {
    id: "1",
    title: "Junior Frontend Developer",
    company: "TechFlow Solutions",
    location: "Bangalore, India (Remote)",
    type: "Full-time",
    salary: "₹4L - ₹6L / yr",
    postedAt: "2 days ago",
    category: "Engineering",
    logo: "TF",
    description: "We are looking for a passionate Junior Frontend Developer to join our growing team. You will be working with React, TypeScript, and Tailwind CSS to build modern web applications.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "Strong understanding of HTML, CSS, and JavaScript",
      "Experience with React and Git",
      "Willingness to learn and grow"
    ]
  },
  {
    id: "2",
    title: "UX/UI Design Intern",
    company: "Creative Pulse",
    location: "Mumbai, India",
    type: "Internship",
    salary: "₹15k - ₹20k / mo",
    postedAt: "4 hours ago",
    category: "Design",
    logo: "CP",
    description: "Join our award-winning design team as an intern. You will assist in creating wireframes, prototypes, and high-fidelity designs for mobile and web apps.",
    requirements: [
      "Portfolio demonstrating UI/UX skills",
      "Proficiency in Figma",
      "Good communication skills",
      "Detail-oriented mindset"
    ]
  },
  {
    id: "3",
    title: "Associate Product Manager",
    company: "InnovateNow",
    location: "Gurgaon, India",
    type: "Full-time",
    salary: "₹8L - ₹12L / yr",
    postedAt: "1 day ago",
    category: "Product",
    logo: "IN",
    description: "Start your career in product management with InnovateNow. You will work closely with engineering and design teams to launch new features.",
    requirements: [
      "MBA or Engineering degree",
      "Strong analytical skills",
      "Excellent written and verbal communication",
      "Passion for technology products"
    ]
  },
  {
    id: "4",
    title: "Java Backend Trainee",
    company: "Global Systems",
    location: "Hyderabad, India (Hybrid)",
    type: "Full-time",
    salary: "₹3.5L - ₹5L / yr",
    postedAt: "3 days ago",
    category: "Engineering",
    logo: "GS",
    description: "Great opportunity for freshers to learn enterprise Java development. Training provided on Spring Boot, Microservices, and Cloud technologies.",
    requirements: [
      "Strong knowledge of Core Java",
      "Understanding of OOPS concepts",
      "Basic SQL knowledge",
      "2024/2025 Graduates only"
    ]
  },
  {
    id: "5",
    title: "Digital Marketing Executive",
    company: "BrandBoost",
    location: "Pune, India",
    type: "Full-time",
    salary: "₹3L - ₹4.5L / yr",
    postedAt: "5 days ago",
    category: "Marketing",
    logo: "BB",
    description: "Help us grow our client's brands through social media, SEO, and content marketing strategies.",
    requirements: [
      "Marketing degree or certification",
      "Knowledge of Social Media platforms",
      "Creative thinking",
      "Good copywriting skills"
    ]
  },
  {
    id: "6",
    title: "Data Analyst Junior",
    company: "DataWise",
    location: "Remote",
    type: "Contract",
    salary: "₹40k / mo",
    postedAt: "1 week ago",
    category: "Data",
    logo: "DW",
    description: "Analyze datasets to find trends and insights. Work with Python, SQL, and Tableau.",
    requirements: [
      "Strong Math/Stats background",
      "Python and SQL proficiency",
      "Knowledge of data visualization tools",
      "Problem-solving skills"
    ]
  }
];

export const CATEGORIES = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Data",
  "Sales",
  "HR",
  "Finance"
];
