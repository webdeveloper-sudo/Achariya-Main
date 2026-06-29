import { allSchoolsData } from "./allSchoolsData";
import { slugify } from "../utils/slugify";

export interface NavItem {
  label: string;
  href?: string;
  isHeader?: boolean;
  children?: NavItem[];
}

// Helper to build class/subject items
const NCERTclassItems = (from: number, to: number, baseHref: string): NavItem[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    label: `NCERT Solutions For Class ${from + i}`,
    href: `${baseHref}/class-${from + i}`,
  }));
const CBSEclassItems = (from: number, to: number, baseHref: string): NavItem[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    label: `CBSE Syllabus For Class ${from + i}`,
    href: `${baseHref}/class-${from + i}`,
  }));

// Helper to map schools board wise
const getSchoolsByBoard = (boardName: string): NavItem[] => {
  return allSchoolsData
    .filter((school) => school.board === boardName)
    .map((school) => ({
      label: school.shortName,
      href: `/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`,
    }));
};

export const navConfig: NavItem[] = [
  // ── Home ──────────────────────────────────────────────────────────────────
  // { label: "Home", href: "/" },

  // ── Achariya Schools ──────────────────────────────────────────────────────
  {
    label: "Achariya Schools",
    children: [
      { label: "CBSE Schools", isHeader: true },
      ...getSchoolsByBoard("CBSE"),
      { label: "ICSE / ISC Schools", isHeader: true },
      ...getSchoolsByBoard("ICSE"),
      { label: "State Board Schools", isHeader: true },
      ...getSchoolsByBoard("STATE BOARD"),
    ],
  },

  // ── About Us ──────────────────────────────────────────────────────────────
  {
    label: "About Us",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Why Choose Achariya", href: "/why-achariya" },
      { label: "Chief Mentor", href: "/chief-mentor" },
           { label: "Help Desk", href: "/help-desk" },
    ],
  },

  // ── Admissions ────────────────────────────────────────────────────────────
  {
    label: "Admissions",
    children: [
      { label: "Admission in Chennai", href: "/admissions/chennai" },
      { label: "Admission in Puducherry", href: "/admissions/puducherry" },
      { label: "Admission in Cuddalore", href: "/admissions/cuddalore" },
      { label: "Admission in Coimbatore", href: "/admissions/coimbatore" },
      { label: "Admission in Erode", href: "/admissions/erode" },
      { label: "Admission in Tiruchirappalli", href: "/admissions/tiruchirappalli" },
      { label: "Admission in Karaikal", href: "/admissions/karaikal" },
      { label: "Admission in Villupuram", href: "/admissions/villupuram" },
    ],
  },

  // ── Study Materials ───────────────────────────────────────────────────────
  // {
  //   label: "Study Materials",
  //   children: [
  //     {
  //       label: "NCERT Solutions",
  //       children: NCERTclassItems(1, 12, "/study-materials/ncert-solutions"),
  //     },
  //     {
  //       label: "CBSE Syllabus 2026–27",
  //       children: CBSEclassItems(1, 12, "/study-materials/cbse-syllabus"),
  //     },
  //     {
  //       label: "Learning Concepts",
  //       children: [
  //         { label: "Maths Concepts", href: "/study-materials/concepts/maths" },
  //         { label: "EVS Concepts", href: "/study-materials/concepts/evs" },
  //         { label: "Science Concepts", href: "/study-materials/concepts/science" },
  //         { label: "English Concepts", href: "/study-materials/concepts/english" },
  //         { label: "Physics", href: "/study-materials/concepts/physics" },
  //         { label: "Chemistry", href: "/study-materials/concepts/chemistry" },
  //         { label: "Biology", href: "/study-materials/concepts/biology" },
  //       ],
  //     },
  //     {
  //       label: "Programs",
  //       children: [
  //         { label: "Early Years Programs", href: "/study-materials/programs/early-years" },
  //         { label: "Primary", href: "/study-materials/programs/primary" },
  //         { label: "Secondary", href: "/study-materials/programs/secondary" },
  //         { label: "Digital Enhanced Learning", href: "/study-materials/programs/del" },
  //         { label: "Robotics Curriculum", href: "/study-materials/programs/robotics" },
  //         { label: "Student Exchange Program", href: "/study-materials/programs/exchange" },
  //         { label: "Special Education", href: "/study-materials/programs/special-education" },
  //         { label: "Psychology & Counselling", href: "/study-materials/programs/counselling" },
  //         { label: "RTE Information", href: "/study-materials/programs/rte" },
  //         { label: "Transfer Certificates", href: "/study-materials/programs/tc" },
  //       ],
  //     },
  //     {
  //       label: "Practice Worksheets",
  //       children: [
  //         { label: "Pre Nursery", href: "/study-materials/worksheets/pre-nursery" },
  //         { label: "Nursery", href: "/study-materials/worksheets/nursery" },
  //         ...Array.from({ length: 10 }, (_, i) => ({
  //           label: `Grade ${i + 1}`,
  //           href: `/study-materials/worksheets/grade-${i + 1}`,
  //         })),
  //       ],
  //     },
  //     { label: "Sample Papers", href: "/study-materials/sample-papers" },
  //     {
  //       label: "Calculators",
  //       children: [
  //         { label: "Basic Calculator", href: "/study-materials/calculators/basic" },
  //         { label: "Maths Calculator", href: "/study-materials/calculators/maths" },
  //         { label: "Physics Calculators", href: "/study-materials/calculators/physics" },
  //         { label: "Chemistry Calculator", href: "/study-materials/calculators/chemistry" },
  //       ],
  //     },
  //     {
  //       label: "Formulas",
  //       children: [
  //         { label: "Maths", href: "/study-materials/formulas/maths" },
  //         { label: "Physics", href: "/study-materials/formulas/physics" },
  //         { label: "Chemistry", href: "/study-materials/formulas/chemistry" },
  //       ],
  //     },
  //     { label: "Converters", href: "/study-materials/converters" },
  //     { label: "Poems for Kids", href: "/study-materials/poems" },
  //     { label: "Stories for Kids", href: "/study-materials/stories" },
  //   ],
  // },

  // ── Trending @ Achariya ───────────────────────────────────────────────────
  {
    label: "Trending @ Achariya",
    children: [
       { label: "Blogs", href: "/blogs" },
      { label: "Events", href: "/trending/events" },
      { label: "Activities", href: "/trending/activities" },
            { label: "Help Desk", href: "/help-desk" },

    ],
  },

  // ── Academics ─────────────────────────────────────────────────────────────
  {
    label: "Academics",
    children: [
      { label: "Overview", href: "/academics#overview" },
      { label: "Methodology & Learning Styles", href: "/academics#methodology" },
      { label: "Curriculum", href: "/academics#curriculum" },
      { label: "Higher Education", href: "/academics#higher-education" },
      { label: "Faculty", href: "/academics#faculty" },
      { label: "Technology", href: "/academics#technology" },
      { label: "Library", href: "/academics#library" },
      { label: "Career Guidance", href: "/academics#career-guidance" },
      { label: "Results", href: "/academics#results" },
      { label: "JAIHO", href: "/academics#jaiho" },
      { label: "Icon Academy", href: "/academics#icon-academy" },
      { label: "Miway Labs", href: "/academics#miway-labs" },
      { label: "Wow in Me", href: "/academics#wow-in-me" },
    ],
  },

  // ── Beyond Academics ──────────────────────────────────────────────────────
  {
    label: "Beyond Academics",
    children: [
      { label: "Sports", href: "/beyond-academics/sports" },
      { label: "5 Arts Curriculum", href: "/beyond-academics/five-arts" },
      { label: "Infrastructure", href: "/beyond-academics/infrastructure" },
      { label: "Hostel", href: "/beyond-academics/hostel" },
      { label: "Transport", href: "/beyond-academics/transport" },
      { label: "Community Service", href: "/beyond-academics/community-service" },
      { label: "Celebration", href: "/beyond-academics/celebration" },
    ],
  },
];
