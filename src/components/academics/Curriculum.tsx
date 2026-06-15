"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

// Icons from lucide-react
import { 
  Sun, BookOpen, Binary, Fingerprint, Palette, Trees, Users, Activity, 
  Sparkles, Heart, Brain, GraduationCap, Compass, ShieldCheck, HelpCircle,
  TrendingUp, Award, BarChart, Rocket, Briefcase, Zap, Calendar, Target, Globe
} from "lucide-react";

// Image Imports
import montessoriPoster from "@/assets/images/banners-and-poster/New-International-Montessori-Poster-08-02.jpg";
import primaryImg from "@/assets/images/academics/Academics-front.jpg";
import middleImg from "@/assets/images/students/Middle.jpg";
import seniorImg from "@/assets/images/students/Higher.jpg";

type TabType = "montessori" | "primary" | "middle" | "high-school";

export default function Curriculum() {
  const [activeTab, setActiveTab] = useState<TabType>("montessori");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#montessori") setActiveTab("montessori");
      else if (hash === "#primary") setActiveTab("primary");
      else if (hash === "#middle") setActiveTab("middle");
      else if (hash === "#high-school") setActiveTab("high-school");
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const selectTab = (tab: TabType) => {
    setActiveTab(tab);
    window.history.pushState(null, "", `#${tab}`);
    
    // Smooth scroll to the curriculum section so the tab change is in view
    const element = document.getElementById("curriculum");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Montessori Activities
  const montCategories = [
    {
      title: "Morning Rituals & Grounding",
      icon: <Sun className="w-4 h-4 text-amber-500" />,
      items: [
        "Golden Smile Meditation",
        "Divya Drishti (Visioning Practice)",
        "Divya Srishti (Creativity Activation)",
        "Divya Vidya (Wisdom Rituals)",
        "Morning Circle & Gratitude Chants",
        "Parihara Statement (Daily Affirmations)"
      ],
      color: "border-amber-100 bg-amber-50/20 dark:border-amber-900/20 dark:bg-amber-950/5"
    },
    {
      title: "Cognitive & Language",
      icon: <BookOpen className="w-4 h-4 text-blue-500" />,
      items: [
        "Phonics and Pre-Reading Activities",
        "Sandpaper Letters & Sound Boxes",
        "Picture Story Cards & Rhyming Games",
        "Pre-Writing & Pencil Grip Practice",
        "Vocabulary Circles & Enrichment"
      ],
      color: "border-blue-100 bg-blue-50/20 dark:border-blue-900/20 dark:bg-blue-950/5"
    },
    {
      title: "Numerical & Logical",
      icon: <Binary className="w-4 h-4 text-emerald-500" />,
      items: [
        "Number Rods and Beads",
        "Counting with Concrete Materials",
        "Pattern Matching & Sorting",
        "Simple Addition/Subtraction Games",
        "Montessori Math Tools"
      ],
      color: "border-emerald-100 bg-emerald-50/20 dark:border-emerald-900/20 dark:bg-emerald-950/5"
    },
    {
      title: "Practical Life & Sensorial",
      icon: <Fingerprint className="w-4 h-4 text-purple-500" />,
      items: [
        "Pouring, Spooning, Lacing, Buttoning",
        "Cleaning, Watering Plants, Mat Rolling",
        "Color Tablets & Smelling Bottles",
        "Sound Cylinders & Shape Recognition",
        "Fine Motor Strengthening Tasks"
      ],
      color: "border-purple-100 bg-purple-50/20 dark:border-purple-900/20 dark:bg-purple-950/5"
    },
    {
      title: "Creativity & Expression",
      icon: <Palette className="w-4 h-4 text-brand-magenta" />,
      items: [
        "Art & Craft with Natural Materials",
        "Clay Modeling & Finger Painting",
        "Music and Movement Sessions",
        "ICON Initiator Style Role Play"
      ],
      color: "border-pink-100 bg-pink-50/20 dark:border-pink-900/20 dark:bg-pink-950/5"
    },
    {
      title: "Environmental & Cultural",
      icon: <Trees className="w-4 h-4 text-green-500" />,
      items: [
        "Nature Walks and Garden Time",
        "Celebration of Indian Festivals",
        "Simple Life Skills (washing, folding)",
        "Sensory Exposure to Real-World Objects"
      ],
      color: "border-green-100 bg-green-50/20 dark:border-green-900/20 dark:bg-green-950/5"
    },
    {
      title: "Social & Value-Based Learning",
      icon: <Users className="w-4 h-4 text-brand-red" />,
      items: [
        "Greeting Concepts & Manners Practice",
        "Value Talks using Puppets & Stories",
        "Group Games for Sharing & Turns",
        "Mini-Influencer Role Modeling"
      ],
      color: "border-red-100 bg-red-50/20 dark:border-red-900/20 dark:bg-red-950/5"
    },
    {
      title: "Spiritual & Inner Development",
      icon: <Activity className="w-4 h-4 text-teal-500" />,
      items: [
        "Mindfulness Exercises & Quiet Time",
        "Reflection & Chanting Rituals",
        "Child-Friendly Meditation Guides",
        "AUM Chanting & Rhythmic Movements"
      ],
      color: "border-teal-100 bg-teal-50/20 dark:border-teal-900/20 dark:bg-teal-950/5"
    }
  ];

  // Primary Activities
  const primaryCategories = [
    {
      title: "LSRW Skill Builders",
      icon: <BookOpen className="w-4 h-4 text-blue-500" />,
      items: [
        "Lingua Lab listening & speaking",
        "Phonics and Pronunciation Practice",
        "Daily Reading with MI & WOW Books",
        "Creative Writing Corner & Journaling",
        "Public Speaking, JAM (Just A Minute)",
        "Weekly Newspaper & Journal Reviews",
        "Listening Circles & Think-Alouds"
      ],
      color: "border-blue-100 bg-blue-50/20 dark:border-blue-900/20 dark:bg-blue-950/5"
    },
    {
      title: "Academic Development",
      icon: <Award className="w-4 h-4 text-brand-red" />,
      items: [
        "11-Step Study Process integration",
        "Spiral Learning Labs",
        "Mind Mapping & Concept Mapping",
        "Subject-specific ICON Practices",
        "Olympiad Prep & Quiz Labs",
        "Math Lab & Concept Worksheets",
        "Subject Journals & Reflection Logs"
      ],
      color: "border-red-100 bg-red-50/20 dark:border-red-900/20 dark:bg-red-950/5"
    },
    {
      title: "Skill & Value-Based",
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      items: [
        "Power Teaching & Peer Coaching",
        "3C: Curiosity, Creativity, Collaboration",
        "Skill Projects & Science Models",
        "WOW Junction Activities",
        "Field Visits & Experiential Learning",
        "Life-Based Take-Home Tasks"
      ],
      color: "border-amber-100 bg-amber-50/20 dark:border-amber-900/20 dark:bg-amber-950/5"
    },
    {
      title: "Emotional & Social",
      icon: <Heart className="w-4 h-4 text-brand-magenta" />,
      items: [
        "Parihara Statements & Diary Concepts",
        "Golden Smile Meditation daily",
        "Circle Time Discussions & Sharing",
        "Blessing Day & Celebration of Self",
        "Happy Parenting Connects",
        "Kingdom Concepts for Inner Strength"
      ],
      color: "border-pink-100 bg-pink-50/20 dark:border-pink-900/20 dark:bg-pink-950/5"
    },
    {
      title: "Innovation & Technology",
      icon: <Brain className="w-4 h-4 text-purple-500" />,
      items: [
        "Robotics, ICT, AI and Media Labs",
        "Think Lab – HOTS Development",
        "Innovation Day Projects & Exhibits",
        "Speed Card Learning & Coding",
        "Digital Storyboarding & Animation"
      ],
      color: "border-purple-100 bg-purple-50/20 dark:border-purple-900/20 dark:bg-purple-950/5"
    },
    {
      title: "Celebrations & Wellness",
      icon: <Sparkles className="w-4 h-4 text-emerald-500" />,
      items: [
        "Festivals, Colour Days, Intel Days",
        "Classroom Theatre & Show-and-Tell",
        "Competitions (Elocution, Debate)",
        "My Kingdom Tree & Citations",
        "Daily Fitness & Wellness Drills"
      ],
      color: "border-emerald-100 bg-emerald-50/20 dark:border-emerald-900/20 dark:bg-emerald-950/5"
    }
  ];

  // Middle Activities
  const middleCategories = [
    {
      title: "Academic Excellence",
      icon: <Award className="w-4 h-4 text-brand-red" />,
      items: [
        "Vedantu Foundation (JEE/NEET/NTSE)",
        "ASTRA In-House Olympiad Benchmarks",
        "11-Step Study Method execution",
        "Spiral Learning Cycles",
        "Mind Maps & Reflection Logs",
        "SWOT Analysis & Performance Graphs",
        "3D Learning: Digital, Direct, Delivery"
      ],
      color: "border-red-100 bg-red-50/20 dark:border-red-900/20 dark:bg-red-950/5"
    },
    {
      title: "Olympiad & Exam Prep",
      icon: <Target className="w-4 h-4 text-blue-500" />,
      items: [
        "Math, Science, English Olympiad Coaching",
        "Mock Tests & Practice Marathons",
        "ASTRA Performance Reports",
        "Coding & Robotics Logic Building",
        "Cambridge Checkpoint Practice",
        "Spell Bee & Wiz Exam training"
      ],
      color: "border-blue-100 bg-blue-50/20 dark:border-blue-900/20 dark:bg-blue-950/5"
    },
    {
      title: "Language & LSRW Fluency",
      icon: <BookOpen className="w-4 h-4 text-purple-500" />,
      items: [
        "Book Reviews & Literary Circles",
        "Newspaper Analysis & World News Hour",
        "Public Speaking, Elocution, Debates",
        "Creative Writing & Essay Marathons",
        "Weekly English Theatre & Skits",
        "Peer Interviews & Podcasts"
      ],
      color: "border-purple-100 bg-purple-50/20 dark:border-purple-900/20 dark:bg-purple-950/5"
    },
    {
      title: "Skill & ICON Development",
      icon: <Compass className="w-4 h-4 text-amber-500" />,
      items: [
        "Skill Projects & Model Making",
        "ICON Lab Progression mapping",
        "Innovator Day & Prototype pitches",
        "WOW Journals (Financial Intel)",
        "Value Labs & Diary Concepts",
        "3C Labs (Collaboration & Curiosity)"
      ],
      color: "border-amber-100 bg-amber-50/20 dark:border-amber-900/20 dark:bg-amber-950/5"
    },
    {
      title: "Emotional & Social Support",
      icon: <Heart className="w-4 h-4 text-brand-magenta" />,
      items: [
        "Golden Smile Meditation daily",
        "Circle Time & Stress Buster Sessions",
        "Kingdom Tree & Blessing Days",
        "Happy Parenting Program connects",
        "Leadership Roles & Student Cabinets",
        "Classroom Debriefs & Check-ins"
      ],
      color: "border-pink-100 bg-pink-50/20 dark:border-pink-900/20 dark:bg-pink-950/5"
    },
    {
      title: "Tech, Innovation & Life Skills",
      icon: <Brain className="w-4 h-4 text-teal-500" />,
      items: [
        "Robotics & AI Labs",
        "ICT Projects (Google Suite, Canva)",
        "Digital Citizenship & Cyber Safety",
        "Typing Skills & Speed Challenges",
        "Coding Bootcamps & STEAM Challenges",
        "Design Thinking Workshops"
      ],
      color: "border-teal-100 bg-teal-50/20 dark:border-teal-900/20 dark:bg-teal-950/5"
    },
    {
      title: "Fitness & Wellness",
      icon: <Activity className="w-4 h-4 text-emerald-500" />,
      items: [
        "Yoga, Silambam & Malkambu",
        "Weekly Sports Ladder Program",
        "Chess, Brain Gym & Martial Arts",
        "Daily Fitness Journals & Workouts"
      ],
      color: "border-emerald-100 bg-emerald-50/20 dark:border-emerald-900/20 dark:bg-emerald-950/5"
    }
  ];

  // High School Activities
  const seniorCategories = [
    {
      title: "Board & Academic Excellence",
      icon: <Award className="w-4 h-4 text-brand-red" />,
      items: [
        "Integrated NCERT / ISC Planning",
        "Unit-wise Performance Diagnostics",
        "11-Step Board Preparation Model",
        "Weekly Subject Concept Clinics",
        "Daily Practice Papers (DPP)",
        "Board Exam Bootcamps & Mock Boards",
        "Science & Commerce Stream Cells",
        "ISC Lab & Investigative Projects"
      ],
      color: "border-red-100 bg-red-50/20 dark:border-red-900/20 dark:bg-red-950/5"
    },
    {
      title: "Competitive Exam Coaching",
      icon: <Target className="w-4 h-4 text-blue-500" />,
      items: [
        "NEET / JEE by Vedantu on campus",
        "SAT / TOEFL / IELTS Language training",
        "CA / CLAT / NDA modules",
        "NIFT / NATA / CUET modules",
        "Limited Batch Mentoring",
        "Weekly Mock Tests & analysis",
        "Time Management & MCQ Accuracy"
      ],
      color: "border-blue-100 bg-blue-50/20 dark:border-blue-900/20 dark:bg-blue-950/5"
    },
    {
      title: "Career Guidance & Mapping",
      icon: <Compass className="w-4 h-4 text-amber-500" />,
      items: [
        "Inborn Potential Analysis (IPA)",
        "Stream Selection Guidance (Grade 9)",
        "Career Clusters: STEM, Design, Law, etc.",
        "Workshops by Industry Achievers",
        "University Webinars & Field Talks",
        "Counselor-Parent-Student Interface",
        "Study Abroad Counselling"
      ],
      color: "border-amber-100 bg-amber-50/20 dark:border-amber-900/20 dark:bg-amber-950/5"
    },
    {
      title: "21st Century Skills",
      icon: <Brain className="w-4 h-4 text-purple-500" />,
      items: [
        "Digital Portfolios & Resumes",
        "Personal Branding Workshops",
        "Critical Thinking & Design Sprints",
        "Icon Mentorship & SOP Writing Labs",
        "Tech Labs: AI, Canva, Excel, PPT"
      ],
      color: "border-purple-100 bg-purple-50/20 dark:border-purple-900/20 dark:bg-purple-950/5"
    },
    {
      title: "Language & LSRW",
      icon: <BookOpen className="w-4 h-4 text-brand-magenta" />,
      items: [
        "TEDx-Style Public Speaking",
        "LSRW Practice Journals",
        "World Current Affairs Debates",
        "Elocution, Anchoring & Podcasts",
        "Content Writing & Essay Craft",
        "Research Presentations"
      ],
      color: "border-pink-100 bg-pink-50/20 dark:border-pink-900/20 dark:bg-pink-950/5"
    },
    {
      title: "Emotional & Social Readiness",
      icon: <Heart className="w-4 h-4 text-teal-500" />,
      items: [
        "Golden Mind Meditation",
        "Time & Stress Management Clinics",
        "Daily Focused Affirmations",
        "Peer Counseling & Diaries",
        "ICON Value-Based Mentoring",
        "Transition Counselling"
      ],
      color: "border-teal-100 bg-teal-50/20 dark:border-teal-900/20 dark:bg-teal-950/5"
    },
    {
      title: "Innovation & Research Platforms",
      icon: <Rocket className="w-4 h-4 text-indigo-500" />,
      items: [
        "Subject Research Symposiums",
        "National Science Fair exhibits",
        "Innovation Labs & Prototype Pitches",
        "Youth Parliament & MUN",
        "Entrepreneurship (WOW in ME)"
      ],
      color: "border-indigo-100 bg-indigo-50/20 dark:border-indigo-900/20 dark:bg-indigo-950/5"
    },
    {
      title: "Recognition & Cabinet",
      icon: <Sparkles className="w-4 h-4 text-emerald-500" />,
      items: [
        "Hall of Fame – Achievers Wall",
        "ICON Category Progression",
        "Scholar Badges & Star Boards",
        "Student Council & Cabinets",
        "Leadership Competitions",
        "Talent Days & Industry Visits"
      ],
      color: "border-emerald-100 bg-emerald-50/20 dark:border-emerald-900/20 dark:bg-emerald-950/5"
    }
  ];

  return (
    <section id="curriculum" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <Heading
          smallTag="ACHARIYA Curriculum"
          title="Nurturing Excellence Across All Stages"
          subtitle="A carefully designed academic pathway from formative years to career readiness."
          tagColor="text-brand-magenta"
          titleColor="text-brand-dark dark:text-white"
          align="center"
        />
      </div>

      {/* Tabs Navigation Bar */}
      <div className="flex justify-center mb-12">
        <div className="flex flex-wrap md:flex-nowrap justify-center bg-white dark:bg-brand-dark/90 p-2 border border-brand-dark/8 dark:border-brand-dark/50 rounded-2xl md:rounded-full shadow-md gap-2 w-full max-w-4xl">
          <button
            onClick={() => selectTab("montessori")}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl md:rounded-full font-sans font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "montessori"
                ? "bg-brand-magenta text-white shadow-md"
                : "text-brand-dark/60 dark:text-brand-light/60 hover:text-brand-magenta hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80"
            }`}
          >
            <Brain size={16} />
            <span>Preschool (MONT)</span>
          </button>
          
          <button
            onClick={() => selectTab("primary")}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl md:rounded-full font-sans font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "primary"
                ? "bg-brand-red text-white shadow-md"
                : "text-brand-dark/60 dark:text-brand-light/60 hover:text-brand-red hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80"
            }`}
          >
            <Sparkles size={16} />
            <span>Primary (1-5)</span>
          </button>

          <button
            onClick={() => selectTab("middle")}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl md:rounded-full font-sans font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "middle"
                ? "bg-brand-gold text-brand-dark shadow-md"
                : "text-brand-dark/60 dark:text-brand-light/60 hover:text-brand-gold hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80"
            }`}
          >
            <Compass size={16} />
            <span>Middle (6-8)</span>
          </button>

          <button
            onClick={() => selectTab("high-school")}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl md:rounded-full font-sans font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "high-school"
                ? "bg-brand-dark text-white dark:bg-brand-dark/85 dark:text-brand-yellow shadow-md"
                : "text-brand-dark/60 dark:text-brand-light/60 hover:text-brand-dark dark:hover:text-brand-yellow hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80"
            }`}
          >
            <GraduationCap size={16} />
            <span>High School (9-12)</span>
          </button>
        </div>
      </div>

      {/* Tabs Content Container */}
      <div className="w-full">
        
        {/* ==================== MONTESSORI TAB ==================== */}
        {activeTab === "montessori" && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono tracking-widest uppercase text-brand-magenta">Ages 2.5 to 6 Years</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-brand-dark dark:text-white uppercase leading-snug">
                    Achariya Montessori Preschool Program
                  </h3>
                  <p className="text-sm font-semibold text-brand-dark/40 dark:text-brand-light/45 italic">
                    &ldquo;A Foundation for Lifelong Success&rdquo;
                  </p>
                </div>
                
                <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
                  <p>
                    At Achariya, we believe that the early years are not just the beginning of learning — they are the 
                    foundation of life. The <strong>MONT Program</strong> at Achariya is a beautifully 
                    curated early childhood education model. Grounded in the timeless Montessori philosophy 
                    and integrated with Achariya’s core spiritual and futuristic values, this program is the first 
                    touchpoint for nurturing confident, compassionate, and curious learners.
                  </p>
                  
                  <p>
                    Our MONT environment is carefully prepared to promote independent exploration, sensorial development, 
                    and purposeful play. Children engage in hands-on activities using specially designed Montessori materials 
                    that help them understand abstract concepts through concrete experiences.
                  </p>

                  <p>
                    Unlike conventional preschools, Achariya’s MONT program integrates the <strong>Divya series (Divya Drishti, 
                    Divya Srishti, Divya Vidya)</strong> to activate the inner potential and intuitive intelligence of young children. 
                    From an early age, our learners are exposed to Golden Smile Meditation, rhythmic chants, and gratitude practices, 
                    fostering emotional regulation, self-awareness, and inner joy.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 w-full flex flex-col justify-center">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
                  <div className="relative aspect-[3/4] max-h-[480px] w-full rounded-2xl overflow-hidden">
                    <Image
                      src={montessoriPoster}
                      alt="Montessori Program Poster"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Activities grid */}
            <div className="space-y-6">
              <h4 className="font-heading font-black text-lg uppercase tracking-wider text-brand-dark/85 dark:text-brand-light/90 text-center">
                Montessori Activities
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {montCategories.map((cat, idx) => (
                  <div key={idx} className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 ${cat.color}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded bg-white dark:bg-brand-dark/90 flex items-center justify-center shadow-sm">
                        {cat.icon}
                      </div>
                      <h5 className="font-heading font-bold text-xs uppercase text-brand-dark/80 dark:text-brand-light/90">
                        {cat.title}
                      </h5>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-650 dark:text-brand-light/60 font-medium">
                      {cat.items.map((item, id) => (
                        <li key={id} className="flex items-start gap-1.5">
                          <span className="text-brand-magenta mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== PRIMARY TAB ==================== */}
        {activeTab === "primary" && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono tracking-widest uppercase text-brand-red">Grades 1 to 5</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-brand-dark dark:text-white uppercase leading-snug">
                    Achariya Primary School
                  </h3>
                  <p className="text-sm font-semibold text-brand-dark/40 dark:text-brand-light/45 italic">
                    &ldquo;Empowering Expression, Enriching Intelligence&rdquo;
                  </p>
                </div>
                
                <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
                  <p>
                    Primary education is the foundation stone of holistic development. At Achariya, we go beyond the 
                    blackboard and book, creating an environment where children become fluent communicators, 
                    confident presenters, and conscious learners. We believe that empowering <strong>LSRW skills 
                    (Listening, Speaking, Reading, and Writing)</strong> at this stage builds not just academic capability, 
                    but also emotional intelligence, interpersonal understanding, and leadership potential.
                  </p>
                  
                  <p>
                    In today&rsquo;s rapidly evolving world, being articulate, expressive, and mindful is more valuable 
                    than rote memory. The Achariya Primary Program ensures that every child thinks deeply, speaks clearly, 
                    listens intently, and writes with purpose — while also excelling in all academic areas.
                  </p>

                  <p>
                    Our curriculum is carefully curated to balance language mastery, conceptual clarity, and creativity. 
                    The integration of LSRW across subjects ensures children express what they learn, understand deeply what 
                    they hear and read, and write thoughtfully about their experiences. Backed by our unique systems like 
                    <em> ICON Practices</em>, <em>Divya Series</em>, <em>WOW Books</em>, <em>Think Labs</em>, and <em>Lift Classes</em>.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 w-full flex flex-col justify-center">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden">
                    <Image
                      src={primaryImg}
                      alt="Achariya Primary School"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Activities grid */}
            <div className="space-y-6">
              <h4 className="font-heading font-black text-lg uppercase tracking-wider text-brand-dark/85 dark:text-brand-light/90 text-center">
                Primary Development Domains
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {primaryCategories.map((cat, idx) => (
                  <div key={idx} className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 ${cat.color}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded bg-white dark:bg-brand-dark/90 flex items-center justify-center shadow-sm">
                        {cat.icon}
                      </div>
                      <h5 className="font-heading font-bold text-xs uppercase text-brand-dark/80 dark:text-brand-light/90">
                        {cat.title}
                      </h5>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-650 dark:text-brand-light/60 font-medium">
                      {cat.items.map((item, id) => (
                        <li key={id} className="flex items-start gap-1.5">
                          <span className="text-brand-red mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== MIDDLE TAB ==================== */}
        {activeTab === "middle" && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono tracking-widest uppercase text-brand-gold">Grades 6 to 8</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-brand-dark dark:text-white uppercase leading-snug">
                    Achariya Middle School
                  </h3>
                  <p className="text-sm font-semibold text-brand-dark/40 dark:text-brand-light/45 italic">
                    &ldquo;From Strong Foundations to Soaring Aspirations&rdquo;
                  </p>
                </div>
                
                <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
                  <p>
                    The middle years mark a critical phase in a child’s intellectual and emotional evolution. 
                    At Achariya, Grades 6 to 8 are designed to be the launchpad for deeper thinking, sharper problem-solving, 
                    and clearer purpose. As children begin connecting classroom knowledge to real-life scenarios, we 
                    cultivate their curiosity, critical reasoning, and career consciousness.
                  </p>
                  
                  <p>
                    We blend the best of traditional conceptual teaching with futuristic skill development and exam-readiness. 
                    Our students engage in applied learning, Olympiad prep, and national-level competitive benchmarking, all 
                    while nurturing the ICON traits of initiators, innovators, impact creators, influencers, and imaginators.
                  </p>
                </div>

                {/* Key Middle School Programs Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/8 p-4 rounded-xl space-y-2">
                    <h5 className="font-heading font-bold text-xs uppercase text-brand-red flex items-center gap-1.5">
                      <Rocket size={14} /> Vedantu Foundation
                    </h5>
                    <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                      Hybrid coaching for Math, Science, and Logical Reasoning, prepping students for JEE, NEET, and NTSE from early grades.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/8 p-4 rounded-xl space-y-2">
                    <h5 className="font-heading font-bold text-xs uppercase text-brand-gold flex items-center gap-1.5">
                      <BarChart size={14} /> ASTRA Assessment
                    </h5>
                    <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                      In-house Olympiad platform to foster healthy competition across campuses and benchmark Science and Math talent.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 w-full flex flex-col justify-center">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden">
                    <Image
                      src={middleImg}
                      alt="Achariya Middle School"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Activities grid */}
            <div className="space-y-6">
              <h4 className="font-heading font-black text-lg uppercase tracking-wider text-brand-dark/85 dark:text-brand-light/90 text-center">
                Middle School Curriculum Domains
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {middleCategories.map((cat, idx) => (
                  <div key={idx} className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 ${cat.color}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded bg-white dark:bg-brand-dark/90 flex items-center justify-center shadow-sm">
                        {cat.icon}
                      </div>
                      <h5 className="font-heading font-bold text-xs uppercase text-brand-dark/80 dark:text-brand-light/90">
                        {cat.title}
                      </h5>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-650 dark:text-brand-light/60 font-medium">
                      {cat.items.map((item, id) => (
                        <li key={id} className="flex items-start gap-1.5">
                          <span className="text-brand-gold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== HIGH SCHOOL TAB ==================== */}
        {activeTab === "high-school" && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold font-mono tracking-widest uppercase text-brand-dark dark:text-brand-yellow">Grades 9 to 12</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-brand-dark dark:text-white uppercase leading-snug">
                    Achariya High & Higher Secondary School
                  </h3>
                  <p className="text-sm font-semibold text-brand-dark/40 dark:text-brand-light/45 italic">
                    &ldquo;Shaping Results. Sharpening Purpose. Securing Futures.&rdquo;
                  </p>
                </div>
                
                <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
                  <p>
                    Grades 9 to 12 are the decisive years in every student’s academic and career journey. At Achariya, 
                    we transform this phase into a purpose-driven pursuit of excellence, offering a perfect balance of 
                    board-focused academic preparation, competitive exam coaching, and career exploration. Here, 
                    every learner is seen as a future achiever, not just another number in a batch.
                  </p>
                  
                  <p>
                    We don’t just train students to crack exams — we nurture their ambitions, refine their strengths, 
                    and expose them to a world full of possibilities. At this stage, our goal is simple: 
                    <strong> Clarity. Competence. Confidence.</strong>
                  </p>
                </div>

                {/* Key Senior Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/8 p-4 rounded-xl space-y-2">
                    <h5 className="font-heading font-bold text-xs uppercase text-brand-magenta flex items-center gap-1.5">
                      <Award size={14} /> Board + Entrance Synchronization
                    </h5>
                    <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                      Synchronized Board syllabus with competitive prep (NEET/JEE, CA, CLAT, SAT, NDA, NID, NIFT, CUET) via NCERT-aligned structures.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/8 p-4 rounded-xl space-y-2">
                    <h5 className="font-heading font-bold text-xs uppercase text-brand-red flex items-center gap-1.5">
                      <Compass size={14} /> Career Mapping & Assessment
                    </h5>
                    <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                      Inborn Potential Analysis (IPA) assessments and counseling sessions map student profiles to global study opportunities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 w-full flex flex-col justify-center">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden">
                    <Image
                      src={seniorImg}
                      alt="Achariya Senior School"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Activities grid */}
            <div className="space-y-6">
              <h4 className="font-heading font-black text-lg uppercase tracking-wider text-brand-dark/85 dark:text-brand-light/90 text-center">
                Senior Academic & Skill Categories
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {seniorCategories.map((cat, idx) => (
                  <div key={idx} className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 ${cat.color}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded bg-white dark:bg-brand-dark/90 flex items-center justify-center shadow-sm">
                        {cat.icon}
                      </div>
                      <h5 className="font-heading font-bold text-xs uppercase text-brand-dark/80 dark:text-brand-light/90">
                        {cat.title}
                      </h5>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-650 dark:text-brand-light/60 font-medium">
                      {cat.items.map((item, id) => (
                        <li key={id} className="flex items-start gap-1.5">
                          <span className="text-brand-dark dark:text-brand-yellow mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

    </section>
  );
}
