export interface Course {
  code: string;
  name: string;
  description: string;
  credits: number;
  prerequisites: string[];
  corequisites: string[];
  offeringSemesters: string[];
  assessment: {
    assignmentWeight: number;
    examWeight: number;
    projectWeight: number;
    quizWeight: number;
  };
  peerData: {
    sampleSize: number;
    weeklyHours: number;
    assignmentDensity: number;
    examDifficulty: number;
    groupworkIntensity: number;
    theoryPracticeRatio: number;
    lastUpdated: string;
  };
  skills: string[];
  relatedAreas: string[]; // Interest areas this course relates to
  impactIndex?: number;
  experiences?: Array<{
    content: string;
    likes: number;
    semester: string;
    outcome?: string;
  }>;
}

export const mockCourses: Course[] = [
  {
    code: 'MATH1051',
    name: 'Calculus & Linear Algebra I',
    description: 'Foundations of calculus and linear algebra, covering limits, derivatives, integrals, and matrix operations',
    credits: 2,
    prerequisites: [],
    corequisites: [],
    offeringSemesters: ['S1', 'S2', 'Summer'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 60,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 78,
      weeklyHours: 12,
      assignmentDensity: 3,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 80,
      lastUpdated: '2025-03-10'
    },
    skills: ['Calculus', 'Linear Algebra', 'Mathematical Reasoning', 'Problem Solving'],
    relatedAreas: ['Data Science', 'Machine Learning', 'Algorithms'],
    impactIndex: 70,
    experiences: [
      {
        content: 'A fundamental math course—content is rich but not too hard. Practice problems are key; tutorials are very helpful.',
        likes: 45,
        semester: '2024-S1'
      },
      {
        content: 'Lays a solid foundation for later algorithms and machine learning courses. Don’t take it lightly.',
        likes: 52,
        semester: '2023-S2',
        outcome: 'Subsequent courses became easier'
      },
      {
        content: 'Past exams are very useful, and question types are relatively stable. Understanding concepts matters more than memorizing formulas.',
        likes: 38,
        semester: '2024-S2'
      }
    ]
  },
  {
    code: 'INFS1200',
    name: 'Introduction to Information Systems',
    description: 'Intro to information systems: database fundamentals, SQL, ER diagrams, and systems analysis',
    credits: 2,
    prerequisites: [],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 65,
      weeklyHours: 10,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 2,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-02-28'
    },
    skills: ['SQL', 'Database Design', 'ER Modeling', 'Systems Analysis', 'Data Management'],
    relatedAreas: ['Databases', 'Web Development', 'Data Science'],
    impactIndex: 62,
    experiences: [
      {
        content: 'A very practical course—SQL skills help a lot for internships. Assignment difficulty is moderate; you’ll master it if you keep up.',
        likes: 48,
        semester: '2024-S1',
        outcome: 'Landed a data analyst internship'
      },
      {
        content: 'A foundational databases course, not difficult but very important. Practice ER design; it will be examined.',
        likes: 41,
        semester: '2023-S2'
      },
      {
        content: 'Clear lectures; the tutorial’s hands-on parts are valuable. Recommend previewing SQL syntax.',
        likes: 36,
        semester: '2024-S2'
      }
    ]
  },
  {
    code: 'CSSE2010',
    name: 'Computer Systems Principles & Programming',
    description: 'Computer systems and C programming; learn low-level systems, memory management, and embedded programming',
    credits: 2,
    prerequisites: ['CSSE1001', 'MATH1051'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 45,
      examWeight: 45,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 58,
      weeklyHours: 18,
      assignmentDensity: 4,
      examDifficulty: 5,
      groupworkIntensity: 1,
      theoryPracticeRatio: 45,
      lastUpdated: '2025-03-20'
    },
    skills: ['C Programming', 'Memory Management', 'Assembly', 'Embedded Systems', 'Low-level Programming'],
    relatedAreas: ['Systems Programming', 'Embedded Systems', 'IoT'],
    impactIndex: 75,
    experiences: [
      {
        content: 'A very challenging course! Switching from Java to C takes adjustment, but you’ll gain deeper understanding of computer systems.',
        likes: 56,
        semester: '2024-S1',
        outcome: 'Got a Systems Engineer offer'
      },
      {
        content: 'Debugging assignments is time-consuming—start early. Labs are crucial for understanding.',
        likes: 44,
        semester: '2023-S2'
      },
      {
        content: 'Foundational for later OS and networking courses. Tough but worth the time.',
        likes: 51,
        semester: '2024-S2'
      }
    ]
  },
  {
    code: 'CSSE2002',
    name: 'Programming in the Large',
    description: 'Large-scale software development: OOP, design patterns, and software engineering best practices',
    credits: 2,
    prerequisites: ['CSSE1001'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 47,
      weeklyHours: 16,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 40,
      lastUpdated: '2025-03-15'
    },
    skills: ['Java', 'OOP', 'Design Patterns', 'Git', 'Testing'],
    relatedAreas: ['Web Development', 'Mobile Apps', 'Systems Programming'],
    impactIndex: 68,
    experiences: [
      {
        content: 'Heavy workload but highly rewarding; the project teaches the real software development process. Strongly recommended!',
        likes: 34,
        semester: '2024-S2',
        outcome: 'Software Engineer @ Atlassian'
      },
      {
        content: 'Exam leans theoretical—design patterns need memorization. Debugging assignments takes time; start early.',
        likes: 28,
        semester: '2024-S1'
      }
    ]
  },
  {
    code: 'COMP3506',
    name: 'Algorithms and Data Structures',
    description: 'In-depth study of algorithm design and analysis, covering sorting, searching, graph algorithms, and more',
    credits: 2,
    prerequisites: ['CSSE2010', 'MATH1061'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 52,
      weeklyHours: 20,
      assignmentDensity: 5,
      examDifficulty: 5,
      groupworkIntensity: 1,
      theoryPracticeRatio: 60,
      lastUpdated: '2025-04-02'
    },
    skills: ['Algorithms', 'Data Structures', 'Python', 'Problem Solving', 'Complexity Analysis'],
    relatedAreas: ['Algorithms', 'Data Science', 'Machine Learning'],
    impactIndex: 72,
    experiences: [{
        content: 'Extremely rigorous! Great for technical interview prep—Google interviews rely heavily on this foundation.',
        likes: 45,
        semester: '2024-S2',
        outcome: 'SWE @ Google Sydney'
      },
      {
        content: 'Challenging but rewarding. The course project helped me truly apply theory.',
        likes: 42,
        semester: '2024-S1',
        outcome: 'Got a Google internship offer'
      },
      {
        content: 'Moderate workload; exam difficulty is reasonable. Clear teaching—follow along to master it.',
        likes: 38,
        semester: '2023-S2'
      }]
  },
  {
    code: 'DECO2800',
    name: 'Design Computing Studio 2',
    description: 'Team project course to build a complete interactive application—from user research to prototyping and implementation',
    credits: 2,
    prerequisites: ['DECO1800', 'CSSE1001'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 0,
      examWeight: 0,
      projectWeight: 100,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 38,
      weeklyHours: 22,
      assignmentDensity: 3,
      examDifficulty: 1,
      groupworkIntensity: 5,
      theoryPracticeRatio: 20,
      lastUpdated: '2025-02-20'
    },
    skills: ['UI/UX Design', 'React', 'Team Collaboration', 'Agile', 'User Research'],
    relatedAreas: ['UI/UX Design', 'Web Development', 'Mobile Apps'],
    impactIndex: 45,
    experiences: [{
        content: 'Group work is significant—find reliable teammates! The project is great for your resume and interviews.',
        likes: 41,
        semester: '2024-S2',
        outcome: 'Product Designer @ Canva'
      },
      {
        content: 'Very practical content and helpful for job hunting. Review prerequisites in advance.',
        likes: 56,
        semester: '2024-S1',
        outcome: 'Pivoted into a desired track'
      }]
  },
  {
    code: 'INFS3202',
    name: 'Web Information Systems',
    description: 'Full-stack web development: front/back-end stack, database design, and cloud deployment',
    credits: 2,
    prerequisites: ['INFS1200', 'CSSE1001'],
    corequisites: [],
    offeringSemesters: ['S1', 'Summer'],
    assessment: {
      assignmentWeight: 60,
      examWeight: 30,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 29,
      weeklyHours: 13,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 2,
      theoryPracticeRatio: 30,
      lastUpdated: '2025-03-28'
    },
    skills: ['Full-Stack Development', 'JavaScript', 'Node.js', 'SQL', 'AWS'],
    relatedAreas: ['Web Development', 'Cloud Computing', 'Databases'],
    impactIndex: 58,
    experiences: [{
        content: 'Challenging but very rewarding. The course project helped me apply theory.',
        likes: 42,
        semester: '2024-S1',
        outcome: 'Got a Google internship offer'
      },
      {
        content: 'Group projects weigh heavily—reliable teammates matter. Overall a good learning experience.',
        likes: 31,
        semester: '2023-S1'
      },
      {
        content: 'Sparked strong interest in the field—highly recommended for those curious about it.',
        likes: 47,
        semester: '2024-S2',
        outcome: 'Secured a research opportunity'
      }]
  },
  {
    code: 'MATH1061',
    name: 'Discrete Mathematics',
    description: 'Foundations of discrete mathematics: logic, set theory, graph theory, and combinatorics',
    credits: 2,
    prerequisites: [],
    corequisites: [],
    offeringSemesters: ['S1', 'S2', 'Summer'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 60,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 64,
      weeklyHours: 10,
      assignmentDensity: 2,
      examDifficulty: 4,
      groupworkIntensity: 0,
      theoryPracticeRatio: 90,
      lastUpdated: '2025-04-10'
    },
    skills: ['Discrete Math', 'Logic', 'Graph Theory', 'Proofs'],
    relatedAreas: ['Algorithms', 'Cybersecurity', 'Machine Learning'],
    impactIndex: 35,
    experiences: [{
        content: 'Moderate workload and reasonable exam difficulty. Clear instruction—follow along to learn well.',
        likes: 38,
        semester: '2023-S2'
      },
      {
        content: 'A theoretical course requiring lots of reading and understanding. Final exam is comprehensive—keep up with the pace.',
        likes: 29,
        semester: '2023-S2'
      },
      {
        content: 'Highly practical—hands-on problem solving helps a lot. Make use of office hours.',
        likes: 44,
        semester: '2024-S1'
      }]
  },
  {
    code: 'COMP4500',
    name: 'Advanced Algorithms',
    description: 'Advanced algorithmic topics including approximation algorithms, randomized algorithms, and computational complexity',
    credits: 2,
    prerequisites: ['COMP3506'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 3,
      weeklyHours: 25,
      assignmentDensity: 5,
      examDifficulty: 5,
      groupworkIntensity: 1,
      theoryPracticeRatio: 70,
      lastUpdated: '2025-01-15'
    },
    skills: ['Advanced Algorithms', 'Complexity Theory', 'Optimization', 'Research'],
    relatedAreas: ['Algorithms', 'Machine Learning', 'Data Science'],
    impactIndex: 82,
    experiences: [{
        content: 'Very practical content and helpful for job hunting. Review prerequisites in advance.',
        likes: 56,
        semester: '2024-S1',
        outcome: 'Pivoted into a desired track'
      },
      {
        content: 'Workload is heavy, but skills improve significantly. I felt more confident with the relevant tech stack afterwards.',
        likes: 52,
        semester: '2023-S1',
        outcome: 'Won a project award'
      },
      {
        content: 'A core course—must build a solid foundation. Exam difficulty is moderate but requires deep understanding.',
        likes: 35,
        semester: '2024-S2'
      }]
  },
  {
    code: 'CSSE3002',
    name: 'The Software Process',
    description: 'Software engineering processes: Agile, DevOps, and modern software development practices',
    credits: 2,
    prerequisites: ['CSSE2002'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 40,
      projectWeight: 20,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 41,
      weeklyHours: 14,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 4,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-03-05'
    },
    skills: ['Agile', 'DevOps', 'CI/CD', 'Software Engineering', 'Scrum'],
    relatedAreas: ['Web Development', 'Mobile Apps', 'Cloud Computing'],
    impactIndex: 61,
    experiences: [
      {
        content: 'Group projects weigh heavily—reliable teammates matter. Overall a good learning experience.',
        likes: 31,
        semester: '2023-S1'
      },
      {
        content: 'This course sparked my interest in the area—strongly recommended for interested students.',
        likes: 47,
        semester: '2024-S2',
        outcome: 'Secured a research opportunity'
      }
    ]
  },
  {
    code: 'COMP3301',
    name: 'Operating Systems Architecture',
    description: 'OS principles and implementation: processes, memory management, and file systems',
    credits: 2,
    prerequisites: ['CSSE2010', 'COMP2048'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 35,
      weeklyHours: 18,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 55,
      lastUpdated: '2025-02-18'
    },
    skills: ['Operating Systems', 'C Programming', 'System Programming', 'Concurrency'],
    relatedAreas: ['Systems Programming', 'Cloud Computing', 'Cybersecurity'],
    impactIndex: 54,
    experiences: [{
        content: 'A theoretical course requiring lots of reading and understanding. Final exam is comprehensive—keep up with the pace.',
        likes: 29,
        semester: '2023-S2'
      },
      {
        content: 'The lecturer is very nice and patient. Assignments are well-designed and progressive.',
        likes: 40,
        semester: '2023-S2'
      },
      {
        content: 'Fast-paced with lots of information. Good note-taking pays off during review.',
        likes: 33,
        semester: '2024-S1'
      }]
  },
  {
    code: 'CSSE1001',
    name: 'Introduction to Software Engineering',
    description: 'Introductory programming with Python and basic software development concepts',
    credits: 2,
    prerequisites: [],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 60,
      examWeight: 30,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 89,
      weeklyHours: 12,
      assignmentDensity: 3,
      examDifficulty: 2,
      groupworkIntensity: 1,
      theoryPracticeRatio: 30,
      lastUpdated: '2025-04-15'
    },
    skills: ['Python', 'Programming Basics', 'Problem Solving', 'Debugging'],
    relatedAreas: ['Web Development', 'Data Science', 'Machine Learning'],
    impactIndex: 45,
    experiences: [{
        content: 'Highly practical—hands-on projects teach a lot. Make good use of office hours.',
        likes: 44,
        semester: '2024-S1'
      },
      {
        content: 'Very practical course—skills can be applied directly to projects.',
        likes: 49,
        semester: '2023-S1',
        outcome: 'Found a related internship'
      },
      {
        content: 'My favorite course! The instructor is experienced and cases come from real projects.',
        likes: 58,
        semester: '2024-S2',
        outcome: 'Startup founder'
      }]
  },
  {
    code: 'COMP3400',
    name: 'Functional Programming',
    description: 'Functional programming paradigm—learn Haskell and advanced abstractions',
    credits: 2,
    prerequisites: ['CSSE2002'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 28,
      weeklyHours: 19,
      assignmentDensity: 4,
      examDifficulty: 5,
      groupworkIntensity: 0,
      theoryPracticeRatio: 70,
      lastUpdated: '2025-03-22'
    },
    skills: ['Haskell', 'Functional Programming', 'Lambda Calculus', 'Type Systems'],
    relatedAreas: ['Algorithms', 'Systems Programming'],
    impactIndex: 52,
    experiences: [
      {
        content: 'Heavy workload but significant skill growth—felt much more confident afterwards.',
        likes: 52,
        semester: '2023-S1',
        outcome: 'Won a project award'
      },
      {
        content: 'A foundational course requiring solid understanding. Exam difficulty is moderate but demands depth.',
        likes: 35,
        semester: '2024-S2'
      }
    ]
  },
  {
    code: 'COMP4702',
    name: 'Machine Learning',
    description: 'Foundations of machine learning: supervised/unsupervised learning and neural networks',
    credits: 2,
    prerequisites: ['COMP3506', 'MATH1061'],
    corequisites: [],
    offeringSemesters: ['S2', 'Summer'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 40,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 61,
      weeklyHours: 21,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 2,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-04-08'
    },
    skills: ['Machine Learning', 'Python', 'Neural Networks', 'Data Analysis', 'TensorFlow'],
    relatedAreas: ['Machine Learning', 'Data Science', 'Algorithms'],
    impactIndex: 85,
    experiences: [{
        content: 'The project was fun—I built an image classifier. Very helpful for landing ML roles!',
        likes: 52,
        semester: '2024-S2',
        outcome: 'ML Engineer @ Amazon'
      },
      {
        content: 'First half is basic; difficulty spikes in the second half. Adjust your strategy in time.',
        likes: 27,
        semester: '2023-S1'
      },
      {
        content: 'Tutorials are super helpful; tutors answer thoroughly. Attend every session if you can.',
        likes: 36,
        semester: '2024-S1'
      }]
  },
  {
    code: 'INFS3200',
    name: 'Advanced Database Systems',
    description: 'Advanced database topics: NoSQL, distributed databases, and big data processing',
    credits: 2,
    prerequisites: ['INFS1200'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 33,
      weeklyHours: 15,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 2,
      theoryPracticeRatio: 40,
      lastUpdated: '2025-02-28'
    },
    skills: ['SQL', 'NoSQL', 'MongoDB', 'Database Design', 'Big Data'],
    relatedAreas: ['Databases', 'Cloud Computing', 'Data Science'],
    impactIndex: 62,
    experiences: [{
        content: 'The lecturer is very nice and patient. Assignments are well-structured and progressive.',
        likes: 40,
        semester: '2023-S2'
      },
      {
        content: 'This course changed my understanding of the area—highly recommended if you’re interested.',
        likes: 51,
        semester: '2023-S2'
      }]
  },
  {
    code: 'COMP3702',
    name: 'Artificial Intelligence',
    description: 'AI fundamentals: search algorithms, logical reasoning, and knowledge representation',
    credits: 2,
    prerequisites: ['COMP3506'],
    corequisites: [],
    offeringSemesters: ['S2', 'Summer'],
    assessment: {
      assignmentWeight: 45,
      examWeight: 45,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 48,
      weeklyHours: 18,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 55,
      lastUpdated: '2025-03-18'
    },
    skills: ['AI', 'Search Algorithms', 'Logic', 'Problem Solving', 'Python'],
    relatedAreas: ['Machine Learning', 'Algorithms', 'Game Development'],
    impactIndex: 73,
    experiences: [
      {
        content: 'Fast-paced with lots of content—good notes are important and help a lot during review.',
        likes: 33,
        semester: '2024-S1'
      },
      {
        content: 'Very practical—skills can be directly applied to projects.',
        likes: 49,
        semester: '2023-S1',
        outcome: 'Found a related internship'
      }
    ]
  },
  {
    code: 'CSSE4630',
    name: 'Cybersecurity Fundamentals',
    description: 'Foundations of cybersecurity: cryptography, authentication, and security protocols',
    credits: 2,
    prerequisites: ['COMP3301', 'MATH1061'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 37,
      weeklyHours: 17,
      assignmentDensity: 3,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 60,
      lastUpdated: '2025-04-01'
    },
    skills: ['Cybersecurity', 'Cryptography', 'Network Security', 'Penetration Testing'],
    relatedAreas: ['Cybersecurity', 'Networks', 'Systems Programming'],
    impactIndex: 76,
    experiences: [{
        content: 'A challenging course but very rewarding. The project helped me truly understand theory.',
        likes: 42,
        semester: '2024-S1',
        outcome: 'Got a Google internship offer'
      },
      {
        content: 'Flexible exam style—focuses more on understanding than rote memorization. Reflective thinking is important.',
        likes: 43,
        semester: '2024-S2'
      },
      {
        content: 'Rich resources and references. Great for building self-learning ability.',
        likes: 39,
        semester: '2023-S1'
      }]
  },
  {
    code: 'CSSE2310',
    name: 'Computer Systems',
    description: 'Computer systems fundamentals: C, memory management, and system calls',
    credits: 2,
    prerequisites: ['CSSE1001'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 60,
      examWeight: 30,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 55,
      weeklyHours: 17,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 0,
      theoryPracticeRatio: 45,
      lastUpdated: '2025-03-25'
    },
    skills: ['C Programming', 'System Programming', 'Memory Management', 'Unix'],
    relatedAreas: ['Systems Programming', 'Cybersecurity'],
    impactIndex: 58,
    experiences: [
      {
        content: 'Moderate workload and reasonable exam difficulty. Clear instruction—follow along to learn well.',
        likes: 38,
        semester: '2023-S2'
      },
      {
        content: 'Very practical and helpful for job hunting. Review prerequisite content in advance.',
        likes: 56,
        semester: '2024-S1',
        outcome: 'Pivoted into a desired track'
      }
    ]
  },
  {
    code: 'DECO3500',
    name: 'Social & Mobile Computing',
    description: 'Mobile app development—learn iOS/Android and social app design',
    credits: 2,
    prerequisites: ['CSSE2002'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 0,
      projectWeight: 70,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 42,
      weeklyHours: 20,
      assignmentDensity: 3,
      examDifficulty: 2,
      groupworkIntensity: 5,
      theoryPracticeRatio: 15,
      lastUpdated: '2025-02-15'
    },
    skills: ['Mobile Development', 'Swift', 'Kotlin', 'UI Design', 'Social Computing'],
    relatedAreas: ['Mobile Apps', 'UI/UX Design', 'Web Development'],
    impactIndex: 64,
    experiences: [
      {
        content: 'Group projects weigh heavily—reliable teammates matter. Overall a good learning experience.',
        likes: 31,
        semester: '2023-S1'
      },
      {
        content: 'This course sparked strong interest—highly recommended for those who like the area.',
        likes: 47,
        semester: '2024-S2',
        outcome: 'Secured a research opportunity'
      }
    ]
  },
  {
    code: 'COMP3520',
    name: 'Pattern Recognition & Analysis',
    description: 'Pattern recognition and analysis: computer vision and image processing',
    credits: 2,
    prerequisites: ['COMP3506', 'MATH1061'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 31,
      weeklyHours: 19,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-03-12'
    },
    skills: ['Computer Vision', 'Pattern Recognition', 'Image Processing', 'OpenCV'],
    relatedAreas: ['Machine Learning', 'Data Science'],
    impactIndex: 69,
    experiences: [
      {
        content: 'A theoretical course requiring lots of reading and understanding. Final exam is comprehensive—keep up with the pace.',
        likes: 29,
        semester: '2023-S2'
      },
      {
        content: 'Highly practical—hands-on projects teach a lot. Make use of office hours.',
        likes: 44,
        semester: '2024-S1'
      }
    ]
  },
  {
    code: 'COMP3600',
    name: 'Computer Networks',
    description: 'Foundations of computer networks: TCP/IP, routing, and network protocols',
    credits: 2,
    prerequisites: ['CSSE2310'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 44,
      weeklyHours: 14,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 1,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-04-05'
    },
    skills: ['Networking', 'TCP/IP', 'Routing', 'Network Protocols', 'Wireshark'],
    relatedAreas: ['Networks', 'Cybersecurity', 'Cloud Computing'],
    impactIndex: 55,
    experiences: [
      {
        content: 'Heavy workload but clear skill improvement—felt much more confident afterwards.',
        likes: 52,
        semester: '2023-S1',
        outcome: 'Won a project award'
      },
      {
        content: 'A core foundational course. Exam difficulty is moderate but requires thorough understanding.',
        likes: 35,
        semester: '2024-S2'
      }
    ]
  },
  {
    code: 'INFS4205',
    name: 'Cloud Computing & Analytics',
    description: 'Cloud platforms and big data analytics: AWS, Azure, and data processing',
    credits: 2,
    prerequisites: ['INFS3202', 'INFS3200'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 30,
      projectWeight: 30,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 35,
      weeklyHours: 18,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 3,
      theoryPracticeRatio: 35,
      lastUpdated: '2025-02-22'
    },
    skills: ['AWS', 'Cloud Computing', 'Big Data', 'Docker', 'Kubernetes'],
    relatedAreas: ['Cloud Computing', 'Data Science', 'Web Development'],
    impactIndex: 78,
    experiences: [{
        content: 'Very practical—project deployed directly to AWS. Interviewers asked a lot about it.',
        likes: 39,
        semester: '2024-S2',
        outcome: 'Cloud Engineer @ AWS'
      },
      {
        content: 'Lab sessions are critical—hands-on practice deepens understanding. Don’t just study theory.',
        likes: 46,
        semester: '2024-S1'
      },
      {
        content: 'The final project is challenging but very rewarding—start early.',
        likes: 54,
        semester: '2023-S2',
        outcome: 'Portfolio highlight'
      }]
  },
  {
    code: 'DECO1800',
    name: 'Design Computing Studio 1',
    description: 'Intro to design thinking and prototyping: user research and interaction design',
    credits: 2,
    prerequisites: [],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 0,
      projectWeight: 70,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 51,
      weeklyHours: 16,
      assignmentDensity: 3,
      examDifficulty: 1,
      groupworkIntensity: 4,
      theoryPracticeRatio: 20,
      lastUpdated: '2025-03-30'
    },
    skills: ['Design Thinking', 'Prototyping', 'User Research', 'Figma', 'Wireframing'],
    relatedAreas: ['UI/UX Design', 'Web Development', 'Mobile Apps'],
    impactIndex: 42,
    experiences: [{
        content: 'The lecturer is very nice and patient. Assignments are well-structured and progressive.',
        likes: 40,
        semester: '2023-S2'
      },
      {
        content: 'Up-to-date content aligned with industry trends. Gained a systematic understanding of the field.',
        likes: 48,
        semester: '2024-S2'
      },
      {
        content: 'Workload is evenly distributed—no sudden pile-up of deadlines. Time management is relatively manageable.',
        likes: 32,
        semester: '2023-S1'
      }]
  },
  {
    code: 'COMP4550',
    name: 'Game Programming',
    description: 'Game development fundamentals: Unity/Unreal engines and game design patterns',
    credits: 2,
    prerequisites: ['CSSE2002', 'MATH1061'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 30,
      examWeight: 20,
      projectWeight: 50,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 39,
      weeklyHours: 23,
      assignmentDensity: 4,
      examDifficulty: 3,
      groupworkIntensity: 3,
      theoryPracticeRatio: 25,
      lastUpdated: '2025-01-28'
    },
    skills: ['Unity', 'C#', 'Game Development', 'Physics Simulation', 'Graphics'],
    relatedAreas: ['Game Development', 'Algorithms', 'UI/UX Design'],
    impactIndex: 48,
    experiences: [{
        content: 'Fast-paced with lots of information. Good note-taking helps a lot during review.',
        likes: 33,
        semester: '2024-S1'
      },
      {
        content: 'Requires strong logical thinking and time to digest concepts, but the gains are substantial.',
        likes: 41,
        semester: '2024-S1'
      }]
  },
  {
    code: 'STAT2203',
    name: 'Probability Models & Data Analysis',
    description: 'Probability and statistical analysis—foundational for data science and machine learning',
    credits: 2,
    prerequisites: ['MATH1051'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 57,
      weeklyHours: 13,
      assignmentDensity: 3,
      examDifficulty: 4,
      groupworkIntensity: 0,
      theoryPracticeRatio: 75,
      lastUpdated: '2025-04-12'
    },
    skills: ['Statistics', 'Probability', 'R', 'Data Analysis', 'Hypothesis Testing'],
    relatedAreas: ['Data Science', 'Machine Learning'],
    impactIndex: 56,
    experiences: [{
        content: 'Very practical—skills are directly applicable to projects.',
        likes: 49,
        semester: '2023-S1',
        outcome: 'Found a related internship'
      },
      {
        content: 'Well-designed curriculum with exercises for each concept—smooth learning curve.',
        likes: 37,
        semester: '2023-S2'
      },
      {
        content: 'Enthusiastic teaching that sparks interest. Lots of class interaction and a great atmosphere.',
        likes: 45,
        semester: '2024-S2'
      }]
  },
  {
    code: 'COMP3710',
    name: 'Compiler Design',
    description: 'Principles of compiler design: lexical analysis, parsing, and code generation',
    credits: 2,
    prerequisites: ['COMP3506', 'CSSE2310'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 22,
      weeklyHours: 21,
      assignmentDensity: 5,
      examDifficulty: 5,
      groupworkIntensity: 0,
      theoryPracticeRatio: 60,
      lastUpdated: '2025-02-08'
    },
    skills: ['Compilers', 'Parsing', 'Code Generation', 'Optimization', 'Formal Languages'],
    relatedAreas: ['Algorithms', 'Systems Programming'],
    impactIndex: 61,
    experiences: [{
        content: 'A challenging course but very rewarding—the project helped me truly apply theory.',
        likes: 42,
        semester: '2024-S1',
        outcome: 'Got a Google internship offer'
      },
      {
        content: 'Exam difficulty is moderate but requires comprehensive review. Past papers help a lot.',
        likes: 34,
        semester: '2023-S1'
      },
      {
        content: 'The lab environment is well-prepared, saving lots of setup time.',
        likes: 30,
        semester: '2024-S1'
      }]
  },
  {
    code: 'INFS3100',
    name: 'Business Intelligence',
    description: 'Business intelligence and data visualization—Tableau, Power BI, and analytics techniques',
    credits: 2,
    prerequisites: ['INFS1200'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 30,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 40,
      weeklyHours: 11,
      assignmentDensity: 2,
      examDifficulty: 2,
      groupworkIntensity: 2,
      theoryPracticeRatio: 40,
      lastUpdated: '2025-03-20'
    },
    skills: ['Business Intelligence', 'Data Visualization', 'Tableau', 'Power BI', 'Analytics'],
    relatedAreas: ['Data Science', 'Databases'],
    impactIndex: 51,
    experiences: [
      {
        content: 'Moderate workload and reasonable exam difficulty. Clear instruction—follow along to learn well.',
        likes: 38,
        semester: '2023-S2'
      },
      {
        content: 'Very practical and helpful for job hunting. Review prerequisite content in advance.',
        likes: 56,
        semester: '2024-S1',
        outcome: 'Pivoted into a desired track'
      }
    ]
  },
  {
    code: 'COMP4403',
    name: 'Software Architecture',
    description: 'Software architecture design: microservices, design patterns, and system architecture',
    credits: 2,
    prerequisites: ['CSSE3002'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 40,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 29,
      weeklyHours: 16,
      assignmentDensity: 3,
      examDifficulty: 4,
      groupworkIntensity: 3,
      theoryPracticeRatio: 50,
      lastUpdated: '2025-03-08'
    },
    skills: ['Software Architecture', 'Microservices', 'Design Patterns', 'System Design', 'API Design'],
    relatedAreas: ['Web Development', 'Cloud Computing', 'Systems Programming'],
    impactIndex: 71,
    experiences: [{
        content: 'Group projects weigh heavily—reliable teammates matter. Overall a good learning experience.',
        likes: 31,
        semester: '2023-S1'
      },
      {
        content: 'Content is substantial without feeling overwhelming—the pacing is well-managed.',
        likes: 50,
        semester: '2023-S2'
      },
      {
        content: 'Group work ratio is reasonable—good teamwork practice without over-reliance.',
        likes: 42,
        semester: '2024-S2'
      }]
  },
  {
    code: 'DECO3801',
    name: 'Design Computing Thesis',
    description: 'Capstone design project—independently complete an innovative design project',
    credits: 4,
    prerequisites: ['DECO2800'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 0,
      examWeight: 0,
      projectWeight: 100,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 26,
      weeklyHours: 24,
      assignmentDensity: 2,
      examDifficulty: 1,
      groupworkIntensity: 4,
      theoryPracticeRatio: 10,
      lastUpdated: '2025-02-12'
    },
    skills: ['Project Management', 'Full-Stack Development', 'UI/UX Design', 'Research', 'Presentation'],
    relatedAreas: ['UI/UX Design', 'Web Development', 'Mobile Apps'],
    impactIndex: 68,
    experiences: [
      {
        content: 'This course sparked my interest in the field—highly recommended for interested students.',
        likes: 47,
        semester: '2024-S2',
        outcome: 'Secured a research opportunity'
      },
      {
        content: 'A theoretical course requiring lots of reading and understanding. Final exam is comprehensive—keep up with the pace.',
        likes: 29,
        semester: '2023-S2'
      }
    ]
  },
  {
    code: 'COMP4650',
    name: 'Natural Language Processing',
    description: 'NLP topics: text analysis, language models, and applications',
    credits: 2,
    prerequisites: ['COMP4702'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 45,
      examWeight: 35,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 34,
      weeklyHours: 20,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 45,
      lastUpdated: '2025-01-25'
    },
    skills: ['NLP', 'Text Mining', 'Language Models', 'BERT', 'Transformers'],
    relatedAreas: ['Machine Learning', 'Data Science', 'Algorithms'],
    impactIndex: 79,
    experiences: [
      {
        content: 'Highly practical—hands-on projects teach a lot. Make use of office hours.',
        likes: 44,
        semester: '2024-S1'
      },
      {
        content: 'Heavy workload but significant skill growth—felt much more confident afterwards.',
        likes: 52,
        semester: '2023-S1',
        outcome: 'Won a project award'
      }
    ]
  },
  {
    code: 'INFS2200',
    name: 'Relational Database Systems',
    description: 'Relational databases in depth: SQL, transaction management, and query optimization',
    credits: 2,
    prerequisites: ['INFS1200'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 62,
      weeklyHours: 12,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 1,
      theoryPracticeRatio: 45,
      lastUpdated: '2025-04-10'
    },
    skills: ['SQL', 'Database Design', 'Query Optimization', 'Transactions', 'Normalization'],
    relatedAreas: ['Databases', 'Web Development', 'Data Science'],
    impactIndex: 53,
    experiences: [{
        content: 'A foundational course—build a solid base. Exam difficulty is moderate but requires deep understanding.',
        likes: 35,
        semester: '2024-S2'
      },
      {
        content: 'Helped me find my future research direction—very grateful!',
        likes: 55,
        semester: '2023-S1',
        outcome: 'Accepted to Honours'
      }]
  },
  // Test Course 1: No-conflict course — can be safely added
  {
    code: 'COMP2048',
    name: 'Mathematical Foundations',
    description: 'Mathematical foundations for CS, including discrete math, logic, set theory, and graph theory',
    credits: 2,
    prerequisites: ['MATH1051'], // Requires MATH1051 as a prerequisite
    corequisites: [],
    offeringSemesters: ['S1', 'S2'], // Offered in both semesters
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 45,
      weeklyHours: 8,
      assignmentDensity: 2,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 70,
      lastUpdated: '2025-01-15'
    },
    skills: ['Discrete Mathematics', 'Logic', 'Set Theory', 'Graph Theory', 'Proof Techniques'],
    relatedAreas: ['Mathematics', 'Computer Science', 'Logic'],
    impactIndex: 75,
    experiences: [{
        content: 'Mathematical foundations are crucial—this course underpins later algorithms classes.',
        likes: 28,
        semester: '2024-S1'
      },
      {
        content: 'Clear lectures with moderate workload; exams require conceptual understanding.',
        likes: 42,
        semester: '2023-S2'
      }]
  },
  // Test Course 2: Conflicting course — will cause conflicts but can be force-added
  {
    code: 'CSSE3002',
    name: 'The Software Process',
    description: 'Software process management, including Agile development, project management, and quality assurance',
    credits: 2,
    prerequisites: ['CSSE2002', 'CSSE2010'], // Requires two prerequisites
    corequisites: [],
    offeringSemesters: ['S2'], // Only offered in Semester 2
    assessment: {
      assignmentWeight: 50,
      examWeight: 30,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 38,
      weeklyHours: 12,
      assignmentDensity: 4,
      examDifficulty: 2,
      groupworkIntensity: 5,
      theoryPracticeRatio: 30,
      lastUpdated: '2025-01-15'
    },
    skills: ['Software Process', 'Agile Development', 'Project Management', 'Quality Assurance', 'Team Collaboration'],
    relatedAreas: ['Software Engineering', 'Project Management', 'Teamwork'],
    impactIndex: 88,
    experiences: [{
        content: 'Lots of group projects—strong teamwork skills are necessary.',
        likes: 35,
        semester: '2024-S2'
      },
      {
        content: 'Taught me how to manage software projects—very practical.',
        likes: 48,
        semester: '2023-S2'
      }]
  },
  // Test Course 3: Completely no-conflict course — basic entry-level course
  {
    code: 'STAT1201',
    name: 'Analysis of Scientific Data',
    description: 'Basics of scientific data analysis: descriptive statistics, probability, and hypothesis testing',
    credits: 2,
    prerequisites: [], // No prerequisites
    corequisites: [],
    offeringSemesters: ['S1', 'S2', 'Summer'], // Offered year-round
    assessment: {
      assignmentWeight: 30,
      examWeight: 60,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 52,
      weeklyHours: 6,
      assignmentDensity: 2,
      examDifficulty: 3,
      groupworkIntensity: 2,
      theoryPracticeRatio: 60,
      lastUpdated: '2025-01-15'
    },
    skills: ['Statistics', 'Data Analysis', 'Probability', 'Hypothesis Testing', 'R Programming'],
    relatedAreas: ['Statistics', 'Data Science', 'Research Methods'],
    impactIndex: 65,
    experiences: [{
        content: 'Great introduction to statistics—clear explanations and suitable for beginners.',
        likes: 38,
        semester: '2024-S1'
      },
      {
        content: 'Patient instructor; moderate workload; exam isn’t hard but requires conceptual understanding.',
        likes: 45,
        semester: '2023-S2'
      }]
  },
  // Test Course 4: Completely no-conflict course — general education
  {
    code: 'DECO1400',
    name: 'Digital Design',
    description: 'Foundations of digital design: user experience, interface design, and prototyping',
    credits: 2,
    prerequisites: [], // No prerequisites
    corequisites: [],
    offeringSemesters: ['S1', 'S2'], // Offered in both semesters
    assessment: {
      assignmentWeight: 60,
      examWeight: 20,
      projectWeight: 20,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 41,
      weeklyHours: 7,
      assignmentDensity: 3,
      examDifficulty: 2,
      groupworkIntensity: 3,
      theoryPracticeRatio: 40,
      lastUpdated: '2025-01-15'
    },
    skills: ['UI/UX Design', 'Prototyping', 'Adobe Creative Suite', 'User Research', 'Design Thinking'],
    relatedAreas: ['Design', 'User Experience', 'Creative Arts'],
    impactIndex: 58,
    experiences: [{
        content: 'A fun design course—assignments are practical and teach many useful skills.',
        likes: 42,
        semester: '2024-S1'
      },
      {
        content: 'Creative instructor; very practical content; helpful for future product work.',
        likes: 36,
        semester: '2023-S2'
      }]
  }
];

// Mock paths for PathPlanner
export const mockPaths = {
  fastest: {
    name: 'Fastest Graduation Path',
    totalSemesters: 6,
    semesters: [
      {
        id: '2025-S1',
        name: '2025 Semester 1',
        courses: [
          { code: 'CSSE1001', name: 'Introduction to Software Engineering', estimatedHours: 12 },
          { code: 'MATH1051', name: 'Calculus & Linear Algebra I', estimatedHours: 14 },
          { code: 'INFS1200', name: 'Introduction to Information Systems', estimatedHours: 10 },
          { code: 'CSSE2010', name: 'Computer Systems', estimatedHours: 16 }
        ]
      },
      {
        id: '2025-S2',
        name: '2025 Semester 2',
        courses: [
          { code: 'CSSE2002', name: 'Programming in the Large', estimatedHours: 16 },
          { code: 'COMP2048', name: 'Mathematical Foundations', estimatedHours: 12 },
          { code: 'STAT1201', name: 'Analysis of Scientific Data', estimatedHours: 13 },
          { code: 'DECO1400', name: 'Digital Design', estimatedHours: 11 }
        ]
      },
      {
        id: '2026-S1',
        name: '2026 Semester 1',
        courses: [
          { code: 'COMP3506', name: 'Algorithms and Data Structures', estimatedHours: 20 },
          { code: 'CSSE2310', name: 'Computer Systems Principles', estimatedHours: 18 },
          { code: 'COMP3301', name: 'Operating Systems', estimatedHours: 17 },
          { code: 'INFS3202', name: 'Web Information Systems', estimatedHours: 12 }
        ]
      }
    ]
  },
  balanced: {
    name: 'Balanced Growth Path',
    totalSemesters: 8,
    semesters: [
      {
        id: '2025-S1',
        name: '2025 Semester 1',
        courses: [
          { code: 'CSSE1001', name: 'Introduction to Software Engineering', estimatedHours: 12 },
          { code: 'MATH1051', name: 'Calculus & Linear Algebra I', estimatedHours: 14 },
          { code: 'INFS1200', name: 'Introduction to Information Systems', estimatedHours: 10 }
        ]
      },
      {
        id: '2025-S2',
        name: '2025 Semester 2',
        courses: [
          { code: 'CSSE2002', name: 'Programming in the Large', estimatedHours: 16 },
          { code: 'COMP2048', name: 'Mathematical Foundations', estimatedHours: 12 },
          { code: 'CSSE2010', name: 'Computer Systems', estimatedHours: 16 }
        ]
      },
      {
        id: '2026-S1',
        name: '2026 Semester 1',
        courses: [
          { code: 'COMP3506', name: 'Algorithms and Data Structures', estimatedHours: 20 },
          { code: 'STAT1201', name: 'Analysis of Scientific Data', estimatedHours: 13 },
          { code: 'DECO1400', name: 'Digital Design', estimatedHours: 11 }
        ]
      },
      {
        id: '2026-S2',
        name: '2026 Semester 2',
        courses: [
          { code: 'COMP3301', name: 'Operating Systems', estimatedHours: 17 },
          { code: 'CSSE2310', name: 'Computer Systems Principles', estimatedHours: 18 },
          { code: 'INFS3202', name: 'Web Information Systems', estimatedHours: 12 }
        ]
      }
    ]
  }
};

// Mock career roles for CareerMapper
export const mockCareerRoles = [
  {
    id: 'software-engineer',
    name: 'Software Engineer',
    description: 'Develop and maintain software applications',
    requiredSkills: ['Java', 'Python', 'Algorithms', 'Data Structures', 'OOP', 'Testing', 'Git'],
    avgSalary: { entry: 75000, mid: 110000, senior: 150000 },
    demandLevel: 'high',
    growthRate: 15,
    topCompanies: ['Google', 'Microsoft', 'Amazon', 'Facebook', 'Atlassian']
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    description: 'Analyze and interpret complex data',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'Data Visualization', 'SQL', 'R'],
    avgSalary: { entry: 80000, mid: 120000, senior: 160000 },
    demandLevel: 'high',
    growthRate: 22,
    topCompanies: ['Google', 'Amazon', 'Netflix', 'Uber', 'Airbnb']
  },
  {
    id: 'product-designer',
    name: 'Product Designer',
    description: 'Design user-friendly product interfaces',
    requiredSkills: ['UI/UX', 'Figma', 'User Research', 'Prototyping', 'HTML', 'CSS'],
    avgSalary: { entry: 70000, mid: 100000, senior: 140000 },
    demandLevel: 'medium',
    growthRate: 12,
    topCompanies: ['Apple', 'Adobe', 'Figma', 'Canva', 'Atlassian']
  },
  {
    id: 'devops-engineer',
    name: 'DevOps Engineer',
    description: 'Manage development and operations processes',
    requiredSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Cloud (AWS/Azure)', 'Scripting'],
    avgSalary: { entry: 85000, mid: 125000, senior: 165000 },
    demandLevel: 'high',
    growthRate: 18,
    topCompanies: ['Amazon', 'Google', 'Microsoft', 'Netflix', 'Atlassian']
  },
  {
    id: 'product-manager',
    name: 'Product Manager',
    description: 'Plan and manage product development',
    requiredSkills: ['Product Strategy', 'Agile', 'User Stories', 'Analytics', 'Communication'],
    avgSalary: { entry: 90000, mid: 130000, senior: 180000 },
    demandLevel: 'medium',
    growthRate: 10,
    topCompanies: ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Atlassian']
  },
  {
    id: 'researcher',
    name: 'Research Scientist',
    description: 'Conduct cutting-edge technology research',
    requiredSkills: ['Research Methods', 'Python', 'Mathematics', 'Machine Learning', 'Publications'],
    avgSalary: { entry: 70000, mid: 105000, senior: 145000 },
    demandLevel: 'low',
    growthRate: 8,
    topCompanies: ['Google AI', 'Microsoft Research', 'IBM Research', 'CSIRO', 'Universities']
  },
  {
    id: 'consultant',
    name: 'IT Consultant',
    description: 'Provide technology consulting for enterprises',
    requiredSkills: ['Business Analysis', 'Cloud', 'Communication', 'Project Management', 'SQL'],
    avgSalary: { entry: 75000, mid: 115000, senior: 155000 },
    demandLevel: 'medium',
    growthRate: 9,
    topCompanies: ['Deloitte', 'PwC', 'Accenture', 'McKinsey', 'BCG']
  }
];
