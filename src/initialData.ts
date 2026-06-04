import { Lecturer, Milestone, MemoryPhoto } from "./types";

export const INITIAL_LECTURERS: Lecturer[] = [
  {
    id: "sarah_jenkins",
    name: "Prof. Sarah Jenkins",
    title: "Professor of Human-Centric Computing",
    department: "Computer Science Dept.",
    quote: "Syntax errors are temporary. The logic you learn here will guide your design of the future.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    tags: ["Inspiring Mentor", "Late Night Debugger", "AI Pioneer"],
    tributeLetter: "Dear Prof. Sarah, thank you for showing us that coding is not just about typing syntax—it is about creating empathy in digital spaces. When we failed our first compile at 3:00 AM, your voice was in our heads encouraging us to trace the stack. Your classroom was a sanctuary where confusion was welcomed and curiosity was celebrated. You didn't just teach us algorithms; you taught us how to debug our lives."
  },
  {
    id: "arthur_sterling",
    name: "Dr. Arthur Sterling",
    title: "Emeritus Professor of Mathematical Analysis",
    department: "Mathematical Sciences",
    quote: "Do not fear the infinity symbol. It is simply a promise that we always have another step to explore.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    tags: ["Philosophy in Math", "Elegant Proofs", "Gentle Soul"],
    tributeLetter: "Dear Dr. Arthur, you made the cold abstraction of mathematical logic feel like poetry written in chalk. Your hand-drawn curves on the chalkboard were legendary, as was your patience when we asked you to repeat the Proof of Convergence for the fifth time. You taught us that every complex problem can be elegant when viewed from the correct dimension. Your legacy lives on in every analytical step we take."
  },
  {
    id: "elena_rostova",
    name: "Prof. Elena Rostova",
    title: "Chair of Creative Literature & Semiotics",
    department: "School of Humanities",
    quote: "Every text has a secret room. Your job as a thinker is to find the key and step inside.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    tags: ["Story Weaver", "Socratic Counselor", "Truth Speaker"],
    tributeLetter: "Dear Prof. Elena, you taught us how to read between the lines and, in doing so, taught us how to read our own desires and aspirations. Your intense gaze over your reading glasses and your insightful questions transformed our quiet lectures into vibrant circles of debate. You reminded us that the words we choose have weight, and the stories we tell shape the reality we inhabit. We write our thank-yous with your rhythms in mind."
  },
  {
    id: "marcus_vance",
    name: "Dr. Marcus Vance",
    title: "Head of Thermodynamics & Fluid Dynamics",
    department: "Department of Physics & Eng.",
    quote: "Entropy always increases, unless you put in the energy. Be the source of energy in every room you enter.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    tags: ["High Voltage lectures", "Chaos Coordinator", "Lab Legend"],
    tributeLetter: "Dear Dr. Marcus, your energy in the 8:00 AM lectures was nothing short of miraculous. You stood on tables, threw tennis balls across the lecture hall to explain momentum, and built mini-rockets inside the lab. You showed us that science is not a quiet library book, but a noisy, thrilling, spark-filled engagement with the universe. You gave us the kinetic drive to never settle for inertia."
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: "m1",
    title: "Semester 1: The Shy Beginnings",
    category: "Orientation & Fresh Start",
    dateStr: "Year 1, Sem 1",
    description: "Walking into room 302, raw strangers clutching laptops. Hearts beating fast, completely lost. Prof. Sarah Jenkins smiled and said, 'The first program you write will fail, but the first friend you outline here will endure.' It was the spark that set our 3-year family clock in motion.",
    highlightText: "A room of strangers, destined to be a family."
  },
  {
    id: "m2",
    title: "Semester 2: Chalk dust & Tea cups",
    category: "Foundations of Bond",
    dateStr: "Year 1, Sem 2",
    description: "Struggling with maths derivations. Dr. Sterling stayed extra hours on rainy Tuesdays, drawing giant infinite loops as we sipped hot tea in the department kitchen. We learned that education wasn't a chore; it was a pure canvas of interactive love.",
    highlightText: "When homework questions turned into endless philosophical life laughs."
  },
  {
    id: "m3",
    title: "Semester 3: The Intermediate Storm",
    category: "Midway Milestones",
    dateStr: "Year 2, Sem 3",
    description: "Deadlines piled up like autumn leaves. We organized our first group study circles in the hallway floor. Realizing we were already halfway through our 3 years, mentors ordered late-night snacks and listened to our student anxieties.",
    highlightText: "Floor-bound coding circles led with warm smiles by our teachers."
  },
  {
    id: "m4",
    title: "Semester 4: The Debugging Carnival",
    category: "The Breakthrough Year",
    dateStr: "Year 2, Sem 4",
    description: "Database configurations crashed, rockets failed to lift in labs. Yet, instead of stern remarks, mentors celebrated our creative glitches, teaching us that failing is just draft version of succeeding. We laughed, cried, and grew so much closer.",
    highlightText: "Celebrating hilarious bugs as beautiful steps of learning."
  },
  {
    id: "m5",
    title: "Semester 5: Real-World Wings",
    category: "Deepening Wisdom",
    dateStr: "Year 3, Sem 5",
    description: "Connecting raw theories to human empathy. Prof. Elena coached us on communication, advising us to write code that comforts souls and solves real pain. Our 3-year tools suddenly transformed from dry textbooks into powerful wings.",
    highlightText: "Becoming not just graduates, but compassionate creators."
  },
  {
    id: "m6",
    title: "Semester 6: The Tearful Standing Ovation",
    category: "The Grand Finale",
    dateStr: "Year 3, Sem 6",
    description: "The final slide of our final presentation had butterflies sketched on the whiteboard. As the class rose in a thunderous applause that lasted five solid minutes, we saw genuine tears of pride in the eyes of our 4 amazing mentors. 3 Years, 6 Semesters, one eternal heartbeat.",
    highlightText: "A standing ovation written in our souls forever."
  }
];

export const INITIAL_PHOTOS: MemoryPhoto[] = [
  {
    id: "photo1",
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    caption: "Our workspace during the final project rush. 12 cups of coffee, 4 compiler errors, and Prof. Jenkins explaining pointers with napkins.",
    date: "November 2025",
    lecturerName: "Prof. Sarah Jenkins",
    x: 18,
    y: 12,
    rotate: -6
  },
  {
    id: "photo2",
    url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
    caption: "Dr. Sterling's blackboard after a three-hour proof. He stood back, covered in chalk dust, and smiled like Da Vinci looking at the Mona Lisa.",
    date: "October 2024",
    lecturerName: "Dr. Arthur Sterling",
    x: 48,
    y: 16,
    rotate: 4
  },
  {
    id: "photo3",
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
    caption: "The Humanities seminar where Prof. Elena questioned our entire perspective on the world. No one spoke for a minute—it was pure intellectual silence.",
    date: "March 2025",
    lecturerName: "Prof. Elena Rostova",
    x: 76,
    y: 10,
    rotate: -2
  },
  {
    id: "photo4",
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    caption: "Field trip with Dr. Marcus Vance to the hydro-power facility. He spent the entire bus ride singing classic rock and pointing out friction mechanics.",
    date: "February 2025",
    lecturerName: "Dr. Marcus Vance",
    x: 15,
    y: 52,
    rotate: 5
  },
  {
    id: "photo5",
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    caption: "The graduation cap trials. This photo was taken by our classmate right when we realized we were actually finishing the journey.",
    date: "May 2026",
    lecturerName: "All Lecturers",
    x: 45,
    y: 54,
    rotate: -4
  },
  {
    id: "photo6",
    url: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&q=80&w=800",
    caption: "Prof. Sarah spending an extra hour after class to comfort a student struggling with home sickness and exam stress. Empathy in action.",
    date: "September 2024",
    lecturerName: "Prof. Sarah Jenkins",
    x: 74,
    y: 50,
    rotate: 7
  }
];

export const INITIAL_SIGNATURES = [
  {
    id: "sig1",
    name: "Alex Rivera",
    message: "Thank you all for the wisdom and patience! I'll never forget the caffeine rushes and blackboard epiphanies. You shaped us into thinkers.",
    date: "June 2026",
    sticker: "🎓",
    badge: "Class Secretary"
  },
  {
    id: "sig2",
    name: "Mina K.",
    message: "To Dr. Arthur, your proof of convergence gave me convergence in my own career paths. Grateful is an understatement!",
    date: "June 2026",
    sticker: "🌟",
    badge: "Lab Rep"
  },
  {
    id: "sig3",
    name: "Jason Chen",
    message: "Prof. Sarah Jenkins, the infinite loops we built were nothing compared to your infinite support. Thank you for always answering my silly compile questions!",
    date: "June 2026",
    sticker: "❤️",
    badge: "Backbenchers President"
  }
];
