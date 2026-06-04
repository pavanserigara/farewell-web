export interface Lecturer {
  id: string;
  name: string;
  title: string;
  department: string;
  quote: string;
  avatar: string;
  relationship: string;
  tributeLetter: string;
}

export interface Milestone {
  id: string;
  title: string;
  category: string;
  dateStr: string;
  description: string;
  highlightText?: string;
}

export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  rotate?: number;
}

export interface Signature {
  id: string;
  name: string;
  message: string;
  sticker: string;
  badge: string;
}

// ==========================================
//   EDIT / MANAGE THESE VALUES EASILY BELOW
// ==========================================

export const COLLEGE_NAME = "Milagres College Kallianpur";
export const BATCH_NAME = "25-BCA (Batch 2023-26)";
export const SPECIALTERMS = "HOD Sushma Mam and Shubhalata Mam guided us from the very beginning, Shravana Mam joined us to add light in Sem 4, and Shemon and Aditi Mam came in Sem 5 to complete our perfect tech family. We say a million Thank Yous!";

// The 5 Supportive BCA Lectures
export const CONSTANT_LECTURERS: Lecturer[] = [
  {
    id: "sushma_mam",
    name: "Sushma Mam (HOD)",
    title: "Head of BCA Department",
    department: "Milagres BCA Faculty",
    quote: "if (student.isConfused) { guideWithSmile(); } else { pushToWings(); }",
    avatar: "/images/sushma.png",
    relationship: "Guided us since the absolute beginning (Semester 1)",
    tributeLetter: "Dear Sushma Mam, you have been the steady rudder of our BCA ship since Day One. As our HOD, you never just sat in an office; you were always in the labs with us, explaining syntax, holding group discussions, and treating us like your own family. Your infinite patience and warm maternal care made Milagres College feel like home. Thank you for always believing in our potential, even when our programs failed to compile!"
  },
  {
    id: "shubhalata_mam",
    name: "Shubhalata Mam",
    title: "Senior Lecturer in computer applications",
    department: "Milagres BCA Faculty",
    quote: "while (learning) { bondStrength++; database.keepPure(); }",
    avatar: "/images/shubalata.png",
    relationship: "Guided us since the absolute beginning (Semester 1)",
    tributeLetter: "Dear Shubhalata Mam, thank you for being the sweetest light of our academic lives since Semester 1. You transformed complex database schema diagrams and programming concepts into cozy, interactive blackboard charts. Your soft voice and quiet encouragement were the best healing medicine during messy exam seasons. We will carry your teachings in our hearts forever."
  },
  {
    id: "shravana_mam",
    name: "Shravana Mam",
    title: "Lecturer in Computer Applications",
    department: "Milagres BCA Faculty",
    quote: "system.out.println('You are destined for great designs!');",
    avatar: "/images/shravana.png",
    relationship: "Joined us in 4th Semester to elevate our code",
    tributeLetter: "Dear Shravana Mam, when you walked into our classroom in the 4th Semester, we were dealing with advanced, heavy subjects. Yet, your incredible patience and structured lectures instantly simplified everything. You always supported our queries, guided our computer practicals, and became a true friend. We appreciate your tireless efforts and support!"
  },
  {
    id: "aditi_mam",
    name: "Aditi Mam",
    title: "Lecturer in Computer Science",
    department: "Milagres BCA Faculty",
    quote: "body { background: #love; overflow: visible-happiness; }",
    avatar: "/images/adithi.png",
    relationship: "Joined us in 5th Semester & won our hearts",
    tributeLetter: "Dear Aditi Mam, joining us in the crucial 5th Semester, you instantly brought matching warm vibes into our batch. Your cheerful lessons and friendly smile made heavy afternoon labs so refreshing! Thank you for reviewing our projects, checking up on our mental stress, and being an absolute pillar of support."
  },
  {
    id: "shemon_mam",
    name: "Shemon Mam",
    title: "Lecturer in Computer Science",
    department: "Milagres BCA Faculty",
    quote: "import happiness.all.*; try { conquerTheWorld(); }",
    avatar: "/images/shemon.png",
    relationship: "Joined us in 5th Semester to inspire our journey",
    tributeLetter: "Dear Shemon Mam, your entry in Semester 5 infused double energy into our project lab sessions. You always treated us with amazing respect, cracked playful technical jokes, and went miles out of your way to ensure that we succeeded in our BCA trials. Thank you for your support, guidance, and endless care!"
  }
];

// The 6 Semesters Journey of BCA batch
export const CONSTANT_MILESTONES: Milestone[] = [
  {
    id: "m1",
    title: "Semester 1: The First Program",
    category: "Fresh Beginnings at Milagres",
    dateStr: "Year 1 • Sem 1",
    description: "Entering Milagres College lab clutching our brand new textbooks. HOD Sushma Mam and Shubhalata Mam welcomed us with bright computer screens and a promise that this BCA batch would become a family.",
    highlightText: "if (freshers) { beginFamily(); }"
  },
  {
    id: "m2",
    title: "Semester 2: Chalkboard Logic",
    category: "Foundations of Code",
    dateStr: "Year 1 • Sem 2",
    description: "Learning database tables, keys, and logical structures under Shubhalata Mam's chalkboard. Our small friend circles started planning our future computer games and code projects.",
    highlightText: "Creating database relationships with complete love."
  },
  {
    id: "m3",
    title: "Semester 3: The Project Spark",
    category: "Midway Milestone",
    dateStr: "Year 2 • Sem 3",
    description: "Our middle year! Running through computer systems, organizing classroom programs, and sharing lunches under the college trees. The bond was getting extremely sweet.",
    highlightText: "Compiling code ideas amidst cheerful corridor talks."
  },
  {
    id: "m4",
    title: "Semester 4: Shravana Mam's Entry",
    category: "The Advanced Stack",
    dateStr: "Year 2 • Sem 4",
    description: "As software modules got complex in Sem 4, Shravana Mam joined our faculty stack. She guided our system architectures and brought structured logic back to our crazy desktops.",
    highlightText: "import core.support.ShravanaMam;"
  },
  {
    id: "m5",
    title: "Semester 5: Aditi & Shemon Mam",
    category: "Full Tech Powerup",
    dateStr: "Year 3 • Sem 5",
    description: "Our final year begins! Aditi Mam and Shemon Mam entered our lives in Sem 5. With five teachers supporting us, we felt invincible, balancing major software projects and exam checklists.",
    highlightText: "A family of 5 supportive mentors guiding our flight path."
  },
  {
    id: "m6",
    title: "Semester 6: The Farewell Compile",
    category: "One Sweet Tearful Output",
    dateStr: "Year 3 • Sem 6",
    description: "3 Years, 6 Semesters of logic, laughs, lab sheets, and absolute love. We rose together to say the most emotional Thank You to our mentors who gave us wings to soar.",
    highlightText: "System.out.println('Thank you, Milagres!');"
  }
];

// The 6 Classic memory photos - Grid view pics only (date/text removed as requested)
export const CONSTANT_PHOTOS: MemoryPhoto[] = [
  {
    id: "p1",
    url: "/images/all.png",
    caption: "BCA Industrial visit .",
    rotate: -4
  },
  {
    id: "p2",
    url: "/images/class.png",
    caption: "BCA A class.",
    rotate: 3
  },
  {
    id: "p3",
    url: "/images/class2.png",
    caption: "BCA B class.",
    rotate: -6
  },
  {
    id: "p4",
    url: "/images/groupfull.png",
    caption: "College Day.",
    rotate: 5
  },
  {
    id: "p5",
    url: "/images/trip.jpeg",
    caption: "BCA Industrial visit",
    rotate: -3
  },
  {
    id: "p6",
    url: "/images/fusionverse.png",
    caption: "Fusionverse.",
    rotate: 4
  }
];

// Prepopulated static yearbook messages for BCA faculty
export const CONSTANT_SIGNATURES: Signature[] = [
  {
    id: "s1",
    name: "Batch Representative 💻",
    message: "To our HOD Sushma Mam and Shubhalata Mam - thank you for adopting us like your children for 3 full years! And to Shravana, Aditi and Shemon Mam: you completed our family perfectly in our senior semesters. We will code our future with your blessings!",
    sticker: "💝",
    badge: "BCA 2023-2026"
  },
  {
    id: "s2",
    name: "Creative Lab Rep 🌸",
    message: "Milagres College Kallianpur BCA dept will always be my favorite place in the world. Our mentors taught us that behind every dry screen is a kind, empathetic heart. Thank you for never giving up on our bugs!",
    sticker: "✨",
    badge: "BCA 2023-2026"
  },
  {
    id: "s3",
    name: "The Code Junkie 🚀",
    message: "From Semester 1's black screens to Semester 6's complex systems, you five incredible souls were our ultimate debugging compiler. Thank you, teachers! We love you so much!",
    sticker: "❤️",
    badge: "BCA 2023-2026"
  },
  {
    id: "s4",
    name: "Backbenchers League 🧸",
    message: "Even the backbenchers always listened in your classes! You made education so sweet and lovely. Thank you Sushma Mam, Shubhalata Mam, Shravana Mam, Aditi Mam and Shemon Mam for all your love and constant support!",
    sticker: "🎓",
    badge: "BCA 2023-2026"
  }
];
