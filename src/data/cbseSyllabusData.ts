export interface SyllabusSubject {
  name: string;
  code?: string;
  chaptersCount: number;
  description: string;
  topics: string[];
}

export interface ClassSyllabus {
  classLevel: string; // e.g. "1", "2"
  className: string;  // e.g. "Class 1"
  description: string;
  academicYear: string;
  subjects: SyllabusSubject[];
  markingScheme: {
    internalAssessment: string;
    theoryExam: string;
    details: string;
  };
  faqs: { question: string; answer: string }[];
}

// Generate base data for Class 1 to 12
export const cbseSyllabusData: Record<string, ClassSyllabus> = {
  "class-1": {
    classLevel: "1",
    className: "Class 1",
    description: "The primary curriculum for Class 1 is designed to stimulate intellectual curiosity and establish solid foundational skills in literacy, numeracy, and environmental awareness, following the updated CBSE/NCERT guidelines.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-01",
        chaptersCount: 13,
        description: "Focuses on numbers 1-99, basic single-digit addition and subtraction, shapes, space, and introductory measurement.",
        topics: ["Shapes and Space", "Numbers from One to Nine", "Addition & Subtraction", "Numbers from Ten to Twenty", "Time and Data Handling", "Patterns and Money"]
      },
      {
        name: "Environmental Studies (EVS)",
        code: "EVS-01",
        chaptersCount: 10,
        description: "Introduces young minds to their body parts, families, neighborhood, basic safety habits, and the natural world.",
        topics: ["Knowing My Body", "My Family and Neighborhood", "Plants and Animals Around Us", "Food We Eat", "Air and Water", "Safety First"]
      },
      {
        name: "English",
        code: "ENG-01",
        chaptersCount: 10,
        description: "Focuses on phonics, basic vocabulary, short poem recitations, alphabet tracing, and listening comprehension.",
        topics: ["A Happy Child", "Three Little Pigs", "One Little Kitten", "Once I Saw a Little Bird", "Merry-Go-Round", "Flying-Man"]
      }
    ],
    markingScheme: {
      internalAssessment: "50%",
      theoryExam: "50%",
      details: "Continuous and Comprehensive Evaluation (CCE) via classroom worksheets, projects, and oral tests."
    },
    faqs: [
      { question: "Is there a formal board exam for Class 1?", answer: "No, evaluation is entirely continuous and non-stressful through formative activities." },
      { question: "Which textbooks are recommended?", answer: "NCERT textbooks under the National Curriculum Framework (NCF) guidelines are followed." }
    ]
  },
  "class-2": {
    classLevel: "2",
    className: "Class 2",
    description: "Nurturing independent reading, logical calculation, and structured EVS topics to help young minds form connections with their surroundings.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-02",
        chaptersCount: 15,
        description: "Covers two-digit addition/subtraction, introductory multiplication tables, simple weight/capacity concepts, and calendars.",
        topics: ["What is Long, What is Round?", "Counting in Groups", "How Much Can You Carry?", "Tens and Ones", "My Funday", "Lines and Lines"]
      },
      {
        name: "Environmental Studies (EVS)",
        code: "EVS-02",
        chaptersCount: 12,
        description: "Expands into community helpers, weather patterns, transport modes, and caring for plants/animals.",
        topics: ["My Family & Neighbors", "Food, Clothes & Shelter", "Festivals We Celebrate", "Weather and Seasons", "Means of Transport", "Plants: Our Green Friends"]
      },
      {
        name: "English",
        code: "ENG-02",
        chaptersCount: 10,
        description: "Improves reading comprehension, simple sentence framing, nouns, pronouns, and verbs.",
        topics: ["First Day at School", "Haldi's Adventure", "I am Lucky!", "I Want", "Smile", "The Wind and the Sun"]
      }
    ],
    markingScheme: {
      internalAssessment: "50%",
      theoryExam: "50%",
      details: "Continuous worksheets, listening/speaking skills assessment, and term-end evaluations."
    },
    faqs: [
      { question: "Are second languages taught in Class 2?", answer: "Yes, Hindi or Tamil is introduced as a second language to build early bilingual skills." }
    ]
  },
  "class-3": {
    classLevel: "3",
    className: "Class 3",
    description: "Introduces formal learning styles, structured science/social science concepts within Environmental Studies, and basic grammar logic.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-03",
        chaptersCount: 14,
        description: "Covers three-digit numbers, division, visual patterns, mapping places, and metric conversions.",
        topics: ["Where to Look From", "Fun with Numbers", "Give and Take", "Long and Short", "Shapes and Designs", "Who is Heavier?"]
      },
      {
        name: "Environmental Studies (EVS)",
        code: "EVS-03",
        chaptersCount: 24,
        description: "Detailed exploration of water sources, animal habitats, food cooking methods, and postal systems.",
        topics: ["Poonam's Day Out", "The Plant Fairy", "Water O' Water!", "Our First School", "Foods We Eat", "Flying High", "Sharing Our Feelings"]
      },
      {
        name: "English",
        code: "ENG-03",
        chaptersCount: 10,
        description: "Expands vocabulary, writing short paragraphs, prepositions, adjectives, and comprehension passages.",
        topics: ["Good Morning", "The Magic Garden", "Bird Talk", "Nina and the Baby Sparrows", "Little by Little", "The Enormous Turnip"]
      }
    ],
    markingScheme: {
      internalAssessment: "40%",
      theoryExam: "60%",
      details: "Four formative assessments and two summative evaluations over the academic term."
    },
    faqs: [
      { question: "How does the grading system work in Class 3?", answer: "Direct numerical marks are converted to an 8-point grading scale under CBSE guidelines." }
    ]
  },
  "class-4": {
    classLevel: "4",
    className: "Class 4",
    description: "Developing analytical abilities in arithmetic, logical connections in history and geography under EVS, and expressive writing in languages.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-04",
        chaptersCount: 14,
        description: "Teaches large numbers, division algorithms, fractions, basic geometry, perimeter, and bar charts.",
        topics: ["Building with Bricks", "Long and Short", "A Trip to Bhopal", "Tick-Tick-Tick", "The Way The World Looks", "Halves and Quarters"]
      },
      {
        name: "Environmental Studies (EVS)",
        code: "EVS-04",
        chaptersCount: 27,
        description: "Covers natural resources, life cycles, forestry, sanitation, waste management, and global lifestyles.",
        topics: ["Going to School", "Ear to Ear", "A Day with Nandu", "The Story of Amrita", "Anita and the Honeybees", "Omana's Journey", "From the Window"]
      },
      {
        name: "English",
        code: "ENG-04",
        chaptersCount: 9,
        description: "Focuses on comprehension, adverbs, conjunctions, creative writing, and formal letter structures.",
        topics: ["Wake Up!", "Neha's Alarm Clock", "Noses", "The Little Fir Tree", "Run!", "Nasruddin's Aim"]
      }
    ],
    markingScheme: {
      internalAssessment: "45%",
      theoryExam: "55%",
      details: "Formative assignments, STEM projects, and term examinations."
    },
    faqs: [
      { question: "Are computers part of the curriculum?", answer: "Yes, coding and digital literacy are integrated as co-scholastic subjects." }
    ]
  },
  "class-5": {
    classLevel: "5",
    className: "Class 5",
    description: "The transition grade from primary school to middle school. Emphasizes self-study habits, scientific observation, and mathematical problem-solving.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-05",
        chaptersCount: 14,
        description: "Covers decimals, percentages, volume, area, advanced fractions, and maps.",
        topics: ["The Fish Tale", "Shapes and Angles", "How Many Squares?", "Parts and Wholes", "Does it Look the Same?", "Be My Multiple, I'll be Your Factor"]
      },
      {
        name: "Environmental Studies (EVS)",
        code: "EVS-05",
        chaptersCount: 22,
        description: "Includes animal senses, seed dispersal, water conservation, fuel resources, and space exploration.",
        topics: ["Super Senses", "A Snake Charmer's Story", "From Tasting to Digesting", "Seeds and Seeds", "Experiments with Water", "A Treat for Mosquitoes"]
      },
      {
        name: "English",
        code: "ENG-05",
        chaptersCount: 10,
        description: "Focuses on direct/indirect speech, active/passive voice, vocabulary synonyms, and poetry analysis.",
        topics: ["Ice-cream Man", "Wonderful Waste", "Teamwork", "Flying Together", "Shadow", "Robinson Crusoe Discovers a Footprint"]
      }
    ],
    markingScheme: {
      internalAssessment: "40%",
      theoryExam: "60%",
      details: "Term-wise assessments including oral skills, visual projects, and written examinations."
    },
    faqs: [
      { question: "What is BMIT and does it apply here?", answer: "Yes, Brain Mapping Intelligence Tests are applied to align a student's Middle School pathway with their natural intelligences." }
    ]
  },
  "class-6": {
    classLevel: "6",
    className: "Class 6",
    description: "Beginning of Middle School. General science splits into concrete physical/biological themes, and social studies introduces history, civics, and geography.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-06",
        chaptersCount: 12,
        description: "Introduces algebra, ratio and proportion, integers, basic geometric constructions, and symmetry.",
        topics: ["Knowing Our Numbers", "Whole Numbers", "Playing with Numbers", "Basic Geometrical Ideas", "Understanding Elementary Shapes", "Integers", "Fractions"]
      },
      {
        name: "Science",
        code: "SCI-06",
        chaptersCount: 11,
        description: "Covers food sources, components, sorting materials, light shadows, electricity, and water ecosystems.",
        topics: ["Components of Food", "Sorting Materials into Groups", "Separation of Substances", "Getting to Know Plants", "Body Movements", "Motion and Measurement of Distances"]
      },
      {
        name: "Social Science",
        code: "SST-06",
        chaptersCount: 15,
        description: "Covers ancient histories, planet earth in the solar system, and elements of local government.",
        topics: ["What, Where, How and When?", "From Hunting-Gathering to Growing Food", "The Earth in the Solar System", "Globe: Latitudes and Longitudes", "What is Government?", "Key Elements of a Democratic Government"]
      }
    ],
    markingScheme: {
      internalAssessment: "30%",
      theoryExam: "70%",
      details: "Mid-term tests, notebook evaluation, subject enrichment activities, and final term exams."
    },
    faqs: [
      { question: "Is a third language mandatory in Class 6?", answer: "Yes, CBSE requires a third language (e.g. Sanskrit, French, or regional options) starting in Class 6." }
    ]
  },
  "class-7": {
    classLevel: "7",
    className: "Class 7",
    description: "Fostering analytical experimentation in science, advanced fractional math, and critical inquiry in socio-political life.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-07",
        chaptersCount: 13,
        description: "Focuses on rational numbers, simple equations, congruence of triangles, exponents, and solid visualization.",
        topics: ["Integers", "Fractions and Decimals", "Data Handling", "Simple Equations", "Lines and Angles", "The Triangle and its Properties", "Congruence of Triangles"]
      },
      {
        name: "Science",
        code: "SCI-07",
        chaptersCount: 13,
        description: "Examines heat transfer, acids/bases, physical/chemical changes, weather adaptation, and respiration in organisms.",
        topics: ["Nutrition in Plants & Animals", "Heat", "Acids, Bases and Salts", "Physical and Chemical Changes", "Respiration in Organisms", "Transportation in Animals and Plants"]
      },
      {
        name: "Social Science",
        code: "SST-07",
        chaptersCount: 16,
        description: "Covers medieval Indian history, dynamics of the earth, gender equality, and advertising systems.",
        topics: ["Tracing Changes Through a Thousand Years", "New Kings and Kingdoms", "Our Environment", "Inside Our Earth", "On Equality", "Role of the Government in Health"]
      }
    ],
    markingScheme: {
      internalAssessment: "20%",
      theoryExam: "80%",
      details: "As per the uniform assessment scheme of CBSE: 20 marks for internal tests/enrichment and 80 marks for term-end exams."
    },
    faqs: [
      { question: "Does the science syllabus include lab work?", answer: "Yes, basic laboratory practicals and physics/chemistry demo classes are part of the learning program." }
    ]
  },
  "class-8": {
    classLevel: "8",
    className: "Class 8",
    description: "Preparing middle school students for secondary board expectations. Emphasizes scientific reasoning, algebraic formulas, and Constitutional studies.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-08",
        chaptersCount: 13,
        description: "Covers linear equations, quadrilaterals, data handling, squares/cubes roots, mensuration, and introduction to graphs.",
        topics: ["Rational Numbers", "Linear Equations in One Variable", "Understanding Quadrilaterals", "Practical Geometry", "Data Handling", "Mensuration", "Exponents and Powers"]
      },
      {
        name: "Science",
        code: "SCI-08",
        chaptersCount: 13,
        description: "Covers synthetic fibers, micro-organisms, coal/petroleum, cell structure, reproduction, chemical effects of current, and force.",
        topics: ["Crop Production and Management", "Microorganisms: Friend and Foe", "Coal and Petroleum", "Combustion and Flame", "Cell - Structure and Functions", "Reaching the Age of Adolescence"]
      },
      {
        name: "Social Science",
        code: "SST-08",
        chaptersCount: 15,
        description: "Focuses on modern colonial history, agricultural geography, the Indian Constitution, and the judicial system.",
        topics: ["How, When and Where", "From Trade to Territory", "Resources & Land Use", "Agriculture and Industries", "The Indian Constitution & Secularism", "Understanding Our Criminal Justice System"]
      }
    ],
    markingScheme: {
      internalAssessment: "20%",
      theoryExam: "80%",
      details: "Strict adherence to CBSE Middle Stage guidelines ensuring conceptual strength before Secondary transition."
    },
    faqs: [
      { question: "Are board exams conducted in Class 8?", answer: "No, evaluation is school-based, though standard summative exams prepare students for class 9 board registrations." }
    ]
  },
  "class-9": {
    classLevel: "9",
    className: "Class 9",
    description: "The launching pad for CBSE Board exams. High-focus academic syllabus with rigorous foundations in math proofs, organic/inorganic sciences, and comprehensive social histories.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics",
        code: "MTH-09",
        chaptersCount: 12,
        description: "Covers number systems, polynomials, coordinate geometry, linear equations, Euclid's geometry, triangles, quadrilaterals, surface areas, and probability.",
        topics: ["Number Systems", "Polynomials", "Coordinate Geometry", "Linear Equations in Two Variables", "Lines & Angles", "Triangles", "Quadrilaterals", "Heron's Formula", "Surface Areas and Volumes"]
      },
      {
        name: "Science",
        code: "SCI-09",
        chaptersCount: 12,
        description: "Comprehensive study of matter, atomic structure, tissues, motion, gravitation, work, energy, sound, and natural resources.",
        topics: ["Matter in Our Surroundings", "Is Matter Around Us Pure?", "Atoms and Molecules", "Structure of the Atom", "The Fundamental Unit of Life: Cell", "Tissues", "Motion", "Force and Laws of Motion"]
      },
      {
        name: "Social Science",
        code: "SST-09",
        chaptersCount: 18,
        description: "Explores the French Revolution, global climates, electoral politics in India, and food security resources.",
        topics: ["The French Revolution", "Socialism in Europe and the Russian Revolution", "India - Size and Location", "Physical Features of India", "What is Democracy? Why Democracy?", "Constitutional Design", "People as Resource"]
      }
    ],
    markingScheme: {
      internalAssessment: "20 marks",
      theoryExam: "80 marks",
      details: "Internal (20 marks) is divided into periodic tests (10 marks), notebook submission (5 marks), and subject enrichment lab activities (5 marks)."
    },
    faqs: [
      { question: "Is Class 9 syllabus tested in CBSE Class 10 Board exams?", answer: "No, Board exams cover only the Class 10 syllabus, but Class 9 serves as the mandatory pre-requisite conceptual foundation." }
    ]
  },
  "class-10": {
    classLevel: "10",
    className: "Class 10",
    description: "Board Exam Year. Rigorous, high-performance coaching backed by intensive revision cycles, sample paper practice, and expert subject counseling.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Mathematics (Standard/Basic)",
        code: "041 / 241",
        chaptersCount: 14,
        description: "Advanced algebraic equations, trigonometry ratios, arithmetic progression, circles, coordinate metrics, and statistical analytics.",
        topics: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry", "Some Applications of Trigonometry", "Statistics"]
      },
      {
        name: "Science",
        code: "086",
        chaptersCount: 13,
        description: "Teaches chemical reactions, acid reactions, carbon compounds, metals, control/coordination, heredity, electricity, magnetism, and visual light principles.",
        topics: ["Chemical Reactions and Equations", "Acids, Bases and Salts", "Metals and Non-metals", "Carbon and its Compounds", "Life Processes", "Control and Coordination", "How do Organisms Reproduce?", "Heredity and Evolution", "Light - Reflection and Refraction"]
      },
      {
        name: "Social Science",
        code: "087",
        chaptersCount: 20,
        description: "Covers nationalism in Europe & India, manufacturing industries, political parties, globalization, and consumer awareness.",
        topics: ["The Rise of Nationalism in Europe", "Nationalism in India", "Resources and Development", "Water Resources & Agriculture", "Power Sharing & Federalism", "Gender, Religion and Caste", "Money and Credit", "Globalization and the Indian Economy"]
      }
    ],
    markingScheme: {
      internalAssessment: "20 marks",
      theoryExam: "80 marks (Board Exam)",
      details: "Board written theory exam accounts for 80% marks. Internal evaluation (20 marks) includes practical test performance and project portfolios."
    },
    faqs: [
      { question: "What is the difference between Mathematics Basic and Standard?", answer: "Standard Math is for students wishing to pursue Mathematics in Class 11-12. Basic Math has a simpler question paper pattern and is for non-math streams." },
      { question: "When are board practical exams conducted?", answer: "Usually in January/February, followed by written Board papers in February/March." }
    ]
  },
  "class-11": {
    classLevel: "11",
    className: "Class 11",
    description: "Transition to Senior Secondary. Specialized streams (Science & Commerce) prepare students for career destinations and professional entrance examinations.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Physics (Science Stream)",
        code: "042",
        chaptersCount: 14,
        description: "Kinematics, laws of motion, thermodynamics, work energy, gravitation, bulk matter mechanics, kinetic theory, and wave oscillations.",
        topics: ["Units and Measurements", "Motion in a Straight Line", "Motion in a Plane", "Laws of Motion", "Work, Energy and Power", "System of Particles and Rotational Motion", "Gravitation", "Thermodynamics"]
      },
      {
        name: "Chemistry (Science Stream)",
        code: "043",
        chaptersCount: 9,
        description: "Atomic structure, chemical bonding, thermodynamics, equilibrium, redox reactions, organic chemistry fundamentals, and hydrocarbons.",
        topics: ["Some Basic Concepts of Chemistry", "Structure of Atom", "Classification of Elements and Periodicity", "Chemical Bonding and Molecular Structure", "Chemical Thermodynamics", "Equilibrium", "Redox Reactions"]
      },
      {
        name: "Accountancy (Commerce Stream)",
        code: "055",
        chaptersCount: 12,
        description: "Financial accounting frameworks, double-entry bookkeeping, ledger postings, trial balances, bank reconciliations, and depreciation analytics.",
        topics: ["Introduction to Accounting", "Theory Base of Accounting", "Recording of Transactions", "Bank Reconciliation Statement", "Trial Balance and Rectification of Errors", "Depreciation, Provisions and Reserves"]
      }
    ],
    markingScheme: {
      internalAssessment: "30 marks (Practicals)",
      theoryExam: "70 marks (School Exam)",
      details: "Practicals/Project reports make up 30 marks. Written board-pattern examinations contribute 70 marks."
    },
    faqs: [
      { question: "Does Achariya provide integrated JEE/NEET prep in Class 11?", answer: "Yes, expert coaches run integrated batches during academic hours." }
    ]
  },
  "class-12": {
    classLevel: "12",
    className: "Class 12",
    description: "Senior Secondary Board & Graduation. Advanced streams focusing on CBSE Board Examinations and competitive tests like JEE, NEET, and CUET.",
    academicYear: "2026-27",
    subjects: [
      {
        name: "Physics (Science Stream)",
        code: "042",
        chaptersCount: 14,
        description: "Electrostatics, current electricity, magnetic effects, electromagnetic induction, optics, dual nature of matter, atoms, and semiconductor devices.",
        topics: ["Electric Charges and Fields", "Electrostatic Potential and Capacitance", "Current Electricity", "Moving Charges and Magnetism", "Electromagnetic Induction", "Alternating Current", "Ray Optics", "Wave Optics"]
      },
      {
        name: "Chemistry (Science Stream)",
        code: "043",
        chaptersCount: 10,
        description: "Solutions, electrochemistry, chemical kinetics, d and f block elements, coordination compounds, haloalkanes, alcohols, aldehydes, and biomolecules.",
        topics: ["Solutions", "Electrochemistry", "Chemical Kinetics", "The d- and f- Block Elements", "Coordination Compounds", "Haloalkanes and Haloarenes", "Alcohols, Phenols and Ethers", "Aldehydes, Ketones and Carboxylic Acids"]
      },
      {
        name: "Accountancy (Commerce Stream)",
        code: "055",
        chaptersCount: 10,
        description: "Partnership firm accounts, share capital issues, debenture accounting, cash flow statements, and financial ratio analysis.",
        topics: ["Accounting for Share Capital", "Issue of Debentures", "Financial Statements of a Company", "Analysis of Financial Statements", "Accounting Ratios", "Cash Flow Statement"]
      }
    ],
    markingScheme: {
      internalAssessment: "30 marks (External Practical)",
      theoryExam: "70 marks (National Board)",
      details: "National board written exam contributes 70 marks. Practical external evaluation includes lab viva, project portfolios, and experiments."
    },
    faqs: [
      { question: "How does the school prepare students for Board exams?", answer: "We conduct three pre-board series, weekly tests, sample paper workshops, and time-management tutorials." }
    ]
  }
};
