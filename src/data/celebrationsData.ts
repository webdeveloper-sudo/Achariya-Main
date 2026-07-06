export interface CelebrationFest {
  slug: string;
  title: string;
  desc: string;
  inDepthDesc: string;
  date: string;
  highlights: string[];
  image: string;
  iconName: "Music" | "Sparkles" | "Gift" | "Award" | "Activity" | "Flame" | "BookOpen" | "Heart" | "Smile";
}

export const celebrationsData: CelebrationFest[] = [
  {
    slug: "annual-day-showcase",
    title: "Annual Day Showcase",
    desc: "A grand celebration of music, theatrical performances, dance, and awards ceremony highlighting student talent.",
    inDepthDesc: "Our Annual Day Showcase is the flagship cultural event of the year. It brings together the entire Achariya community to celebrate artistic expression, collaboration, and student achievements. The evening features professionally choreographed dance productions, Broadway-style theatrical dramas, musical orchestras, and the prestigious annual prize distribution ceremony. Students take complete ownership of stage management, scripting, and hosting, helping them build immense self-confidence and leadership skills.",
    date: "Mid December Annually",
    iconName: "Music",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Dynamic theatrical performances and classical dance productions",
      "Annual award ceremony celebrating academic and co-curricular excellence",
      "Completely student-hosted and student-managed stage production",
      "Audience of over 5,000 parents, alumni, and distinguished guests"
    ]
  },
  {
    slug: "achariya-day",
    title: "ACHARIYA Day",
    desc: "Nurturing values, community spirit, and historical pride through dynamic student parades and exhibitions.",
    inDepthDesc: "Achariya Day is a celebration of our institutional heritage, values, and community commitment. Founded with the mission to provide value-integrated education, this day features special value assemblies, interactive student exhibitions showcasing multiple intelligence projects, and colorful parades. It is a day of reflection, celebration of milestones, and re-dedication to our core mission of nurturing future-ready compassionate leaders.",
    date: "October 12th Annually",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "March past and cultural parades by student houses",
      "Multiple Intelligence project exhibitions open to the public",
      "Community service launches and green campus campaigns",
      "Alumni meet and interaction sessions with current students"
    ]
  },
  {
    slug: "montessori-festivals",
    title: "Montessori Festivals",
    desc: "Special sensory days, child-led projects, and interactive orientations celebrating early childhood learning.",
    inDepthDesc: "Our Montessori Festivals are designed specifically for our youngest learners (stages 0 to 6 years). They celebrate child-led discovery, sensory play, and early child development milestones. Parents are invited to interact with their children in curated classroom environments, participating in hands-on activities that highlight the Montessori philosophy of learning by doing.",
    date: "February Annually",
    iconName: "Gift",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Sensory development activity zones and play arenas",
      "Student-led demonstrations of Montessori materials",
      "Interactive workshops for parents on early childhood parenting",
      "Vibrant art and crafts exhibition by preschool students"
    ]
  },
  {
    slug: "sports-day-ceremonies",
    title: "Sports Day Ceremonies",
    desc: "March-past parades, track events, championship trophies, and specialized formations celebrating team energy.",
    inDepthDesc: "Annual Sports Day at Achariya is a high-octane celebration of athleticism, team spirit, and physical discipline. The event begins with a formal march-past parade, torch relay, and house formations. Students compete in athletic track and field events, relay races, and team demonstrations like Silambam, Mallakhamb, and aerobic displays. It is the culmination of our year-round sports training program, emphasizing healthy competition and sportsmanship.",
    date: "November Annually",
    iconName: "Award",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Formal march-past and house championship trophy race",
      "Track and field finals, relay races, and obstacle courses",
      "Spectacular traditional martial arts and gymnastic displays",
      "Parent and teacher sprint challenges to build community bond"
    ]
  },
  {
    slug: "jaiho-fest",
    title: "JAIHO National Fest",
    desc: "A mega inter-school national festival bringing together thousands of students for sports, arts, and tech events.",
    inDepthDesc: "JAIHO is our signature national inter-school festival, attracting students from across the country. It is a melting pot of talent, offering competitive categories in sports, creative arts, robotics, coding, debate, and music. The festival fosters a spirit of unity, national integration, and healthy competitive fire. It provides a platform for students to network, share ideas, and showcase their skills to industry judges.",
    date: "August Annually",
    iconName: "Flame",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "National-level competitions in over 30 categories",
      "Robotics hackathon and scientific prototype displays",
      "Vibrant cultural battle of the bands and choreography wars",
      "Inspirational talks by youth icons, athletes, and achievers"
    ]
  },
  {
    slug: "icon-academy-cultural-fest",
    title: "Icon Academy Cultural Fest",
    desc: "Artistic, musical, and literary events showcasing talents and promoting creative expression.",
    inDepthDesc: "The Icon Academy Cultural Fest is an annual celebration of fine arts and literary excellence. It provides a dedicated stage for students to explore creative writing, debating, fine arts painting, sculpture, and musical instruments. The festival encourages experimentation and serves as a launching pad for students aiming to build careers in humanities, communications, and fine arts.",
    date: "January Annually",
    iconName: "Activity",
    image: "https://images.unsplash.com/photo-1531058020387-3be344559be6?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Fine arts painting and live sculpting contests",
      "Debate championships and English/vernacular poetry slams",
      "Solo vocal and instrumental music recitals",
      "Drama and mime play competitions judged by theatre experts"
    ]
  },
  {
    slug: "patriotic-national-days",
    title: "Patriotic National Days",
    desc: "Solemn flag hoisting ceremonies, drills, parade formations, and speech contests celebrating national unity.",
    inDepthDesc: "Independence Day and Republic Day are celebrated at Achariya with patriotic fervor and respect. The entire student body gathers for the flag hoisting, followed by guard-of-honor parade marches, drill formations, and patriotic singing. It is an occasion to educate students on constitutional values, the freedom struggle, and their responsibilities as future global citizens of India.",
    date: "Aug 15th & Jan 26th",
    iconName: "Heart",
    image: "https://images.unsplash.com/photo-1599827551805-945917d3b6cd?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Hoisting of the National Flag by chief guests",
      "March past by NCC cadet contingents and student bands",
      "Patriotic speech contests and group singing performances",
      "Honoring local veterans and social change leaders"
    ]
  },
  {
    slug: "heritage-festivals",
    title: "Heritage & Spiritual Festivals",
    desc: "Celebrating cultural diversity through regional festivals with traditional music, drama, and decor.",
    inDepthDesc: "At Achariya, we celebrate India's rich cultural diversity through spiritual and regional festivals like Krishna Jayanthi, Diwali, Pongal, Christmas, and Eid. These events are designed to teach children the underlying messages of peace, truth, and community harmony behind each festival. The campus is transformed with traditional decor, kolams, and lights, while students perform themed plays, songs, and share festive food.",
    date: "Throughout Academic Year",
    iconName: "Smile",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Traditional campus decoration, kolams, and organic lighting",
      "Thematic dramas portraying spiritual messages of harmony",
      "Festive culinary shares, promoting communal dining",
      "Charity distributions to local care centers during festivals"
    ]
  },
  {
    slug: "bmit-science-tech-expo",
    title: "BMIT Science & Tech Expo",
    desc: "An annual innovation fair featuring scientific models, coding projects, and robotics builds.",
    inDepthDesc: "The BMIT Science & Technology Expo is where scientific theories come to life. Students from all grades present working scientific prototypes, software applications, environmental research models, and robotics builds. It highlights Achariya's focus on futuristic engineering capabilities, deep scientific inquiry, and environmental sustainability.",
    date: "September Annually",
    iconName: "BookOpen",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Working scientific prototype exhibits and chemistry labs displays",
      "Autonomous and manual robotics obstacle course competitions",
      "Software, web, and mobile app creations by student coders",
      "Judged by scientists from premium universities and institutions"
    ]
  }
];
