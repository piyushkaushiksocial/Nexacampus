export interface AccreditedCampus {
  id: string;
  name: string;
  university: string;
  location: string;
  city: string;
  state: string;
  zone: "North" | "South" | "West" | "East";
  type: "Deemed University Hub" | "Private University Hub" | "Autonomous Campus" | "Tech & Management Hub";
  naacGrade: "A++" | "A+" | "A";
  naacCgpa?: string;
  nirfRank?: string;
  ugcApproved: boolean;
  wesRecognized: boolean;
  established: number;
  campusArea: string;
  degreesOffered: string[];
  formats: string[];
  facilities: string[];
  avgPlacement: string;
  highestPlacement: string;
  topRecruiters: string[];
  image: string;
  shortDesc: string;
  scholarshipQuotaAvailable: boolean;
}

export const CAMPUSES_DATA: AccreditedCampus[] = [
  {
    id: "mumbai-management-hub",
    name: "Mumbai Premier Management & Finance Campus",
    university: "Mumbai Top Rated Campus",
    location: "Western Suburbs, Mumbai, Maharashtra",
    city: "Mumbai",
    state: "Maharashtra",
    zone: "West",
    type: "Deemed University Hub",
    naacGrade: "A++",
    naacCgpa: "3.59 CGPA",
    nirfRank: "Top 25 Management",
    ugcApproved: true,
    wesRecognized: true,
    established: 1995,
    campusArea: "Modern Urban Campus",
    degreesOffered: ["MBA", "BBA", "Executive MBA", "Commerce & Finance"],
    formats: ["Campus Full-time", "Weekend Batch", "Flexible Learning"],
    facilities: ["Finance & Trading Lab", "Business Case Library", "Startup Cell", "Job Placement Support"],
    avgPlacement: "₹9.8 - ₹12.4 LPA",
    highestPlacement: "₹28.0 LPA",
    topRecruiters: ["Deloitte", "Amazon", "KPMG", "HDFC Bank", "Accenture", "Flipkart"],
    image: "/images/campus-architecture.jpg",
    shortDesc: "Top-rated Mumbai campus known for management, banking, and corporate placement support.",
    scholarshipQuotaAvailable: true
  },
  {
    id: "jaipur-tech-hub",
    name: "Jaipur Smart Tech & Residential Campus",
    university: "Jaipur Tech Campus",
    location: "Jaipur, Rajasthan",
    city: "Jaipur",
    state: "Rajasthan",
    zone: "North",
    type: "Private University Hub",
    naacGrade: "A+",
    naacCgpa: "3.28 CGPA",
    nirfRank: "Top 60 Ranked",
    ugcApproved: true,
    wesRecognized: true,
    established: 2011,
    campusArea: "120-Acre Green Campus",
    degreesOffered: ["MCA (Cloud & AI)", "B.Tech Computer Science", "BBA", "BCA", "Design"],
    formats: ["Campus Full-time", "Hybrid / Blended"],
    facilities: ["Cloud & AI Coding Labs", "Robotics Center", "Student Hostels", "Sports Complex"],
    avgPlacement: "₹8.4 LPA",
    highestPlacement: "₹42.0 LPA",
    topRecruiters: ["Microsoft", "Infosys", "Cognizant", "TCS", "Capgemini", "Wipro"],
    image: "/images/campus-architecture.jpg",
    shortDesc: "Large green campus with modern computer labs, hostels, and strong software placement drives.",
    scholarshipQuotaAvailable: true
  },
  {
    id: "delhi-ncr-hub",
    name: "Delhi NCR Multi-Course Campus",
    university: "Delhi NCR Business Campus",
    location: "Noida / Gurugram, Delhi NCR",
    city: "Delhi",
    state: "Delhi NCR",
    zone: "North",
    type: "Private University Hub",
    naacGrade: "A+",
    naacCgpa: "3.27 CGPA",
    nirfRank: "Top 35 Ranked",
    ugcApproved: true,
    wesRecognized: true,
    established: 2005,
    campusArea: "60-Acre Smart Campus",
    degreesOffered: ["MBA", "MCA", "B.Tech AI & Robotics", "Law", "Commerce"],
    formats: ["Campus Full-time", "Weekend Batch", "Hybrid / Blended"],
    facilities: ["Research & Innovation Center", "Moot Court", "Auditorium", "Placement Cell"],
    avgPlacement: "₹7.9 LPA",
    highestPlacement: "₹35.0 LPA",
    topRecruiters: ["Google", "EY", "American Express", "Standard Chartered", "Tech Mahindra"],
    image: "/images/university-boardroom.jpg",
    shortDesc: "Well-connected Delhi NCR campus offering management, law, engineering, and tech degrees.",
    scholarshipQuotaAvailable: true
  },
  {
    id: "bangalore-tech-hub",
    name: "Bangalore IT & Startup Hub Campus",
    university: "Bangalore Tech Campus",
    location: "South & Tech Corridor, Bangalore, Karnataka",
    city: "Bangalore",
    state: "Karnataka",
    zone: "South",
    type: "Tech & Management Hub",
    naacGrade: "A++",
    naacCgpa: "3.71 CGPA",
    nirfRank: "Top 70 Ranked",
    ugcApproved: true,
    wesRecognized: true,
    established: 1998,
    campusArea: "Multi-Block Tech Campus",
    degreesOffered: ["MCA (AI)", "BCA", "BBA Startups", "Data Science", "B.Tech"],
    formats: ["Campus Full-time", "Tech Hybrid"],
    facilities: ["IT Startup Incubator", "High-Speed Coding Labs", "Industry Mentorship", "Tech Hiring Drives"],
    avgPlacement: "₹8.9 LPA",
    highestPlacement: "₹30.0 LPA",
    topRecruiters: ["Infosys", "IBM", "Oracle", "Cisco", "ThoughtWorks", "Target"],
    image: "/images/tech-learning.jpg",
    shortDesc: "Located in India's IT capital with direct connections to software companies and startups.",
    scholarshipQuotaAvailable: true
  },
  {
    id: "chennai-coastal-hub",
    name: "Chennai Engineering & Science Campus",
    university: "Chennai Academic Campus",
    location: "OMR Tech Corridor, Chennai, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    zone: "South",
    type: "Autonomous Campus",
    naacGrade: "A++",
    naacCgpa: "3.60 CGPA",
    nirfRank: "Top 50 Engineering",
    ugcApproved: true,
    wesRecognized: true,
    established: 2002,
    campusArea: "45-Acre Coastal Campus",
    degreesOffered: ["B.Tech", "Engineering", "Computer Science", "BBA", "Commerce"],
    formats: ["Campus Full-time", "Flexible Learning"],
    facilities: ["Engineering Workshops", "Digital Library", "Hostels", "Core Placement Drives"],
    avgPlacement: "₹7.6 LPA",
    highestPlacement: "₹26.0 LPA",
    topRecruiters: ["TCS", "Zoho", "HCL", "L&T", "Cognizant"],
    image: "/images/campus-architecture.jpg",
    shortDesc: "Strong engineering and computer science campus in Chennai with core IT and manufacturing recruiters.",
    scholarshipQuotaAvailable: true
  },
  {
    id: "dehradun-foothills-hub",
    name: "Dehradun Foothills Engineering Campus",
    university: "Dehradun Engineering Campus",
    location: "Dehradun, Uttarakhand",
    city: "Dehradun",
    state: "Uttarakhand",
    zone: "North",
    type: "Autonomous Campus",
    naacGrade: "A+",
    naacCgpa: "3.45 CGPA",
    nirfRank: "Top State Ranked",
    ugcApproved: true,
    wesRecognized: false,
    established: 2008,
    campusArea: "25-Acre Mountain Campus",
    degreesOffered: ["B.Tech Computer Science", "B.Tech Civil", "Agriculture", "BBA"],
    formats: ["Campus Full-time"],
    facilities: ["Modern Labs", "Peaceful Study Environment", "Hostels", "Sports Grounds"],
    avgPlacement: "₹7.2 LPA",
    highestPlacement: "₹28.5 LPA",
    topRecruiters: ["L&T", "Tata Projects", "Infosys", "TCS", "Bosch"],
    image: "/images/campus-architecture.jpg",
    shortDesc: "Scenic campus in Dehradun focused on engineering, computer science, and hands-on internships.",
    scholarshipQuotaAvailable: true
  }
];
