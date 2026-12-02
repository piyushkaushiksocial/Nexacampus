export interface ProgramSyllabus {
  semester: string;
  subjects: string[];
}

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface ProgramReview {
  author: string;
  role: string;
  rating: number;
  comment: string;
  verifiedStudent: boolean;
}

export interface Program {
  id: string;
  name: string;
  shortName: string;
  university: string;
  universityLogo?: string;
  location: string;
  category: "Management" | "Technology & AI" | "Commerce & Finance" | "Engineering" | "Executive";
  degreeLevel: "Master's" | "Bachelor's" | "Executive" | "Certification";
  mode: "Campus Full-time" | "Flexible Learning" | "Hybrid / Blended" | "Executive Weekend";
  duration: string;
  accreditations: string[];
  nirfRank?: string;
  totalFee: number;
  semesterFee: number;
  emiStartsAt: number;
  avgPlacementCtc: string;
  highestCtc: string;
  topRecruiters: string[];
  examMode: "Online from Home" | "Exam Centers" | "Project & Assignment Based";
  specializations: string[];
  eligibility: string;
  nexaScholarship: {
    maxWaiver: string;
    totalSeats: number;
    seatsRemaining: number;
    tier: string;
  };
  highlights: string[];
  bestFor: string;
  coverImage?: string;
  syllabus?: ProgramSyllabus[];
  faqs?: ProgramFaq[];
  reviews?: ProgramReview[];
}

export const PROGRAMS_DATA: Program[] = [
  {
    id: "mba-management-tech",
    name: "MBA in Management & Tech",
    shortName: "MBA Management",
    university: "Mumbai Top Rated Campus",
    location: "Mumbai & Major Cities",
    category: "Management",
    degreeLevel: "Master's",
    mode: "Flexible Learning",
    duration: "2 Years (4 Semesters)",
    accreditations: ["UGC Approved", "NAAC A++ Rated", "AICTE Approved"],
    nirfRank: "Top 25 Ranked",
    totalFee: 196000,
    semesterFee: 49000,
    emiStartsAt: 8166,
    avgPlacementCtc: "₹9.8 LPA",
    highestCtc: "₹24.0 LPA",
    topRecruiters: ["Deloitte", "KPMG", "Amazon", "HDFC Bank", "Accenture", "ICICI Bank"],
    examMode: "Online from Home",
    specializations: ["FinTech", "Business Analytics", "Marketing", "Operations", "HR"],
    eligibility: "Any graduate with at least 50% marks.",
    nexaScholarship: {
      maxWaiver: "40%",
      totalSeats: 35,
      seatsRemaining: 9,
      tier: "Merit Support"
    },
    highlights: [
      "Real business case studies from top companies",
      "Live weekend classes with industry experts",
      "Job placement help and resume review"
    ],
    bestFor: "Students and working professionals who want a strong management degree with flexible timing.",
    coverImage: "/images/hero-student.jpg",
    syllabus: [
      {
        semester: "Semester 1",
        subjects: ["Basics of Management", "Marketing", "Accounting", "Business Economics", "Communication Skills"]
      },
      {
        semester: "Semester 2",
        subjects: ["Business Finance", "Operations", "Human Resources", "Business Law", "Office Tech Tools"]
      },
      {
        semester: "Semester 3",
        subjects: ["Business Strategy", "Main Subject 1", "Main Subject 2", "Data Basics", "Project Planning"]
      },
      {
        semester: "Semester 4",
        subjects: ["Digital Business", "Advanced Subject 1", "Advanced Subject 2", "Final Project"]
      }
    ],
    faqs: [
      {
        question: "Is this MBA degree valid for jobs and government exams?",
        answer: "Yes! All listed courses follow UGC rules and are 100% valid for private jobs, government exams, and studying abroad."
      },
      {
        question: "How do exams happen?",
        answer: "Depending on your choice, you can take exams safely from home on a laptop or at an exam center."
      },
      {
        question: "Can I pay fees every month?",
        answer: "Yes, you can pay in simple monthly parts (0% interest EMI) over 12 to 24 months."
      }
    ],
    reviews: [
      {
        author: "Kavita R.",
        role: "Senior Consultant",
        rating: 5,
        comment: "I finished my MBA while keeping my job. The weekend classes were easy to follow and helped me get a promotion.",
        verifiedStudent: true
      },
      {
        author: "Aditya D.",
        role: "Operations Lead",
        rating: 5,
        comment: "Very simple study app and helpful counselors who guided me at every step.",
        verifiedStudent: true
      }
    ]
  },
  {
    id: "mca-cloud-ai",
    name: "MCA in Cloud & Artificial Intelligence",
    shortName: "MCA Cloud & AI",
    university: "Jaipur Tech Campus",
    location: "Jaipur & Online Support",
    category: "Technology & AI",
    degreeLevel: "Master's",
    mode: "Campus Full-time",
    duration: "2 Years (4 Semesters)",
    accreditations: ["UGC Approved", "NAAC A+ Rated", "AICTE Approved"],
    nirfRank: "Top 60 Ranked",
    totalFee: 158000,
    semesterFee: 39500,
    emiStartsAt: 6580,
    avgPlacementCtc: "₹8.4 LPA",
    highestCtc: "₹21.0 LPA",
    topRecruiters: ["Microsoft", "TCS", "Infosys", "Wipro", "Capgemini", "Cognizant"],
    examMode: "Online from Home",
    specializations: ["Cloud Computing", "Artificial Intelligence", "Cyber Security", "Full Stack Coding"],
    eligibility: "BCA, B.Sc IT/CS, or any graduate with Maths.",
    nexaScholarship: {
      maxWaiver: "35%",
      totalSeats: 30,
      seatsRemaining: 11,
      tier: "Tech Support"
    },
    highlights: [
      "Hands-on coding labs for Cloud and AI",
      "Build real software projects for your resume",
      "Free interview practice with tech mentors"
    ],
    bestFor: "Students who love coding, AI, and want high-paying software jobs.",
    coverImage: "/images/tech-learning.jpg",
    syllabus: [
      {
        semester: "Semester 1",
        subjects: ["Python Coding", "Computer Basics", "Database Systems", "Web Design", "Maths for Coding"]
      },
      {
        semester: "Semester 2",
        subjects: ["Java Programming", "Cloud Basics", "Operating Systems", "Software Testing", "Data Structures"]
      },
      {
        semester: "Semester 3",
        subjects: ["Machine Learning", "Cloud Security", "App Development", "Big Data", "Mini Project"]
      },
      {
        semester: "Semester 4",
        subjects: ["AI Projects", "Internship / Industry Work", "Final Viva"]
      }
    ],
    faqs: [
      {
        question: "Do I need prior coding experience?",
        answer: "Basic computer knowledge is enough. The first semester teaches Python and coding fundamentals from scratch."
      },
      {
        question: "Is placement support included?",
        answer: "Yes, students get resume building, mock interviews, and access to tech hiring drives."
      }
    ],
    reviews: [
      {
        author: "Rohan S.",
        role: "Software Engineer",
        rating: 5,
        comment: "The coding labs and AI projects helped me switch into a cloud developer role within 6 months.",
        verifiedStudent: true
      }
    ]
  },
  {
    id: "mba-business-finance",
    name: "MBA in Finance & Global Business",
    shortName: "MBA Finance",
    university: "Delhi NCR Business Campus",
    location: "Delhi NCR & Hybrid",
    category: "Commerce & Finance",
    degreeLevel: "Master's",
    mode: "Hybrid / Blended",
    duration: "2 Years (4 Semesters)",
    accreditations: ["UGC Approved", "NAAC A+ Rated", "AICTE Approved"],
    nirfRank: "Top 35 Ranked",
    totalFee: 199000,
    semesterFee: 49750,
    emiStartsAt: 8290,
    avgPlacementCtc: "₹8.9 LPA",
    highestCtc: "₹22.5 LPA",
    topRecruiters: ["EY", "Google", "American Express", "Standard Chartered", "Tech Mahindra"],
    examMode: "Exam Centers",
    specializations: ["Finance & Banking", "International Business", "Digital Marketing"],
    eligibility: "Bachelor's degree with 50% marks.",
    nexaScholarship: {
      maxWaiver: "30%",
      totalSeats: 25,
      seatsRemaining: 7,
      tier: "Merit Support"
    },
    highlights: [
      "Mix of campus workshops and flexible classes",
      "Strong focus on banking, finance, and stock markets",
      "Dedicated career counselors for job placement"
    ],
    bestFor: "Students aiming for banking, finance, or corporate analyst careers.",
    coverImage: "/images/university-boardroom.jpg"
  },
  {
    id: "bba-business-startups",
    name: "BBA in Business & Entrepreneurship",
    shortName: "BBA Business",
    university: "North India Business Campus",
    location: "Chandigarh / Delhi NCR",
    category: "Management",
    degreeLevel: "Bachelor's",
    mode: "Campus Full-time",
    duration: "3 Years (6 Semesters)",
    accreditations: ["UGC Approved", "NAAC A+ Rated"],
    nirfRank: "Top 40 Ranked",
    totalFee: 144000,
    semesterFee: 24000,
    emiStartsAt: 6000,
    avgPlacementCtc: "₹5.6 LPA",
    highestCtc: "₹14.0 LPA",
    topRecruiters: ["Flipkart", "Zomato", "Byju's", "HDFC", "Reliance"],
    examMode: "Exam Centers",
    specializations: ["Startups", "Digital Marketing", "Retail Management", "Finance"],
    eligibility: "12th Pass in any stream (Arts, Commerce, or Science).",
    nexaScholarship: {
      maxWaiver: "45%",
      totalSeats: 40,
      seatsRemaining: 14,
      tier: "Early Bird"
    },
    highlights: [
      "Learn how to start and run a real business",
      "Practical marketing and sales training",
      "Affordable fees with easy monthly installments"
    ],
    bestFor: "12th-pass students who want to learn business, startups, or marketing right after school.",
    coverImage: "/images/campus-architecture.jpg"
  },
  {
    id: "mba-healthcare-operations",
    name: "MBA in Operations & Healthcare",
    shortName: "MBA Operations",
    university: "Pune Academic Campus",
    location: "Pune, Maharashtra",
    category: "Management",
    degreeLevel: "Master's",
    mode: "Flexible Learning",
    duration: "2 Years (4 Semesters)",
    accreditations: ["UGC Approved", "NAAC A++ Rated"],
    nirfRank: "Top 50 Ranked",
    totalFee: 169000,
    semesterFee: 42250,
    emiStartsAt: 7040,
    avgPlacementCtc: "₹7.8 LPA",
    highestCtc: "₹18.0 LPA",
    topRecruiters: ["Apollo", "Fortis", "DHL", "Maersk", "Cipla"],
    examMode: "Online from Home",
    specializations: ["Hospital Management", "Supply Chain", "Project Management"],
    eligibility: "Any Graduate with minimum 45% - 50% marks.",
    nexaScholarship: {
      maxWaiver: "30%",
      totalSeats: 20,
      seatsRemaining: 6,
      tier: "Merit Support"
    },
    highlights: [
      "High-demand roles in hospitals and logistics",
      "Simple study notes and recorded lectures",
      "0% interest fee EMI option"
    ],
    bestFor: "Graduates from science, pharma, or operations backgrounds.",
    coverImage: "/images/hero-student.jpg"
  },
  {
    id: "mca-software-data",
    name: "MCA in Data Science & Web Development",
    shortName: "MCA Data Science",
    university: "Bangalore Tech Campus",
    location: "Bangalore, Karnataka",
    category: "Technology & AI",
    degreeLevel: "Master's",
    mode: "Hybrid / Blended",
    duration: "2 Years (4 Semesters)",
    accreditations: ["UGC Approved", "NAAC A++ Rated"],
    nirfRank: "Top 65 Ranked",
    totalFee: 165000,
    semesterFee: 41250,
    emiStartsAt: 6875,
    avgPlacementCtc: "₹8.9 LPA",
    highestCtc: "₹25.0 LPA",
    topRecruiters: ["IBM", "Oracle", "Cisco", "Target", "Infosys"],
    examMode: "Online from Home",
    specializations: ["Data Science", "Full Stack Web", "DevOps"],
    eligibility: "Any graduate (Non-CS students get a bridge course).",
    nexaScholarship: {
      maxWaiver: "35%",
      totalSeats: 30,
      seatsRemaining: 8,
      tier: "Tech Support"
    },
    highlights: [
      "Located in India's biggest IT city ecosystem",
      "Live coding mentorship from senior developers",
      "Portfolio projects on GitHub"
    ],
    bestFor: "Students wanting to enter IT, Data Science, or Software Engineering.",
    coverImage: "/images/tech-learning.jpg"
  },
  {
    id: "btech-computer-civil",
    name: "B.Tech in Computer Science & Smart Tech",
    shortName: "B.Tech CS",
    university: "Dehradun Engineering Campus",
    location: "Dehradun, Uttarakhand",
    category: "Engineering",
    degreeLevel: "Bachelor's",
    mode: "Campus Full-time",
    duration: "4 Years (8 Semesters)",
    accreditations: ["UGC Approved", "AICTE Approved", "NAAC A+ Rated"],
    nirfRank: "Top State Ranked",
    totalFee: 480000,
    semesterFee: 60000,
    emiStartsAt: 10000,
    avgPlacementCtc: "₹7.2 LPA",
    highestCtc: "₹28.5 LPA",
    topRecruiters: ["L&T", "Tata Projects", "Infosys", "TCS", "Bosch"],
    examMode: "Exam Centers",
    specializations: ["Computer Science", "AI & Robotics", "Civil & Smart Cities"],
    eligibility: "10+2 with Physics, Chemistry, and Maths (min 55%).",
    nexaScholarship: {
      maxWaiver: "50%",
      totalSeats: 45,
      seatsRemaining: 12,
      tier: "Merit Support"
    },
    highlights: [
      "Modern campus with hostels and robotics labs",
      "Mandatory 6-month industry internship",
      "Up to 50% scholarship on tuition fee"
    ],
    bestFor: "12th-pass Science (PCM) students looking for a full-time engineering degree.",
    coverImage: "/images/campus-architecture.jpg"
  },
  {
    id: "exec-mba-leadership",
    name: "Executive MBA for Working Professionals",
    shortName: "Executive MBA",
    university: "North India Executive Campus",
    location: "Hybrid / Weekend Batches",
    category: "Executive",
    degreeLevel: "Executive",
    mode: "Executive Weekend",
    duration: "15 Months",
    accreditations: ["UGC Approved", "NAAC A+ Rated"],
    nirfRank: "Top 75 Ranked",
    totalFee: 210000,
    semesterFee: 70000,
    emiStartsAt: 8750,
    avgPlacementCtc: "₹14.5 LPA",
    highestCtc: "₹32.0 LPA",
    topRecruiters: ["McKinsey", "BCG", "Amazon", "Tata Consultancy"],
    examMode: "Project & Assignment Based",
    specializations: ["Leadership", "Product Management", "Strategy"],
    eligibility: "Graduate with 2+ years of job experience.",
    nexaScholarship: {
      maxWaiver: "25%",
      totalSeats: 20,
      seatsRemaining: 5,
      tier: "Executive Grant"
    },
    highlights: [
      "Only weekend classes so your job is never disturbed",
      "Learn directly from IIM/IIT mentors and industry leaders",
      "No heavy rote exams — project-based grading"
    ],
    bestFor: "Working professionals with 2+ years experience aiming for manager or director roles.",
    coverImage: "/images/university-boardroom.jpg"
  }
];
