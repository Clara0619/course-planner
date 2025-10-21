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
    code: 'CSSE2002',
    name: 'Programming in the Large',
    description: '大规模软件开发，学习OOP、设计模式和软件工程最佳实践',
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
      weeklyHours: 18,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 40,
      lastUpdated: '2025-03-15'
    },
    skills: ['Java', 'OOP', 'Design Patterns', 'Git', 'Testing'],
    impactIndex: 68,
    experiences: [
      {
        content: '作业量大但非常有收获，项目让我学会了真正的软件开发流程。强烈推荐！',
        likes: 34,
        semester: '2024-S2',
        outcome: 'Software Engineer @ Atlassian'
      },
      {
        content: '考试偏理论，需要背设计模式。作业debug时间很长，建议早开始。',
        likes: 28,
        semester: '2024-S1'
      }
    ]
  },
  {
    code: 'COMP3506',
    name: 'Algorithms and Data Structures',
    description: '深入学习算法设计与分析，涵盖排序、搜索、图算法等核心内容',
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
      weeklyHours: 22,
      assignmentDensity: 5,
      examDifficulty: 5,
      groupworkIntensity: 1,
      theoryPracticeRatio: 60,
      lastUpdated: '2025-04-02'
    },
    skills: ['Algorithms', 'Data Structures', 'Python', 'Problem Solving', 'Complexity Analysis'],
    impactIndex: 72,
    experiences: [
      {
        content: '非常硬核的课程！对准备技术面试帮助极大，Google面试全靠这门课打底。',
        likes: 45,
        semester: '2024-S2',
        outcome: 'SWE @ Google Sydney'
      }
    ]
  },
  {
    code: 'DECO2800',
    name: 'Design Computing Studio 2',
    description: '团队项目课程，开发完整的交互式应用，涵盖用户研究、原型设计到实现',
    credits: 2,
    prerequisites: ['DECO1800'],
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
      weeklyHours: 25,
      assignmentDensity: 3,
      examDifficulty: 1,
      groupworkIntensity: 5,
      theoryPracticeRatio: 20,
      lastUpdated: '2025-02-20'
    },
    skills: ['UI/UX Design', 'React', 'Team Collaboration', 'Agile', 'User Research'],
    impactIndex: 45,
    experiences: [
      {
        content: '组工比重很大，一定要找靠谱的队友！但项目作品可以放简历，面试很加分。',
        likes: 41,
        semester: '2024-S2',
        outcome: 'Product Designer @ Canva'
      }
    ]
  },
  {
    code: 'INFS3202',
    name: 'Web Information Systems',
    description: '全栈Web开发，学习前后端技术栈、数据库设计和云部署',
    credits: 2,
    prerequisites: ['INFS1200', 'CSSE1001'],
    corequisites: [],
    offeringSemesters: ['S1', 'S2'],
    assessment: {
      assignmentWeight: 60,
      examWeight: 30,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 29,
      weeklyHours: 16,
      assignmentDensity: 3,
      examDifficulty: 3,
      groupworkIntensity: 2,
      theoryPracticeRatio: 30,
      lastUpdated: '2025-03-28'
    },
    skills: ['Full-Stack Development', 'JavaScript', 'Node.js', 'SQL', 'AWS'],
    impactIndex: 58
  },
  {
    code: 'MATH1061',
    name: 'Discrete Mathematics',
    description: '离散数学基础，涵盖逻辑、集合论、图论和组合学',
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
      weeklyHours: 12,
      assignmentDensity: 2,
      examDifficulty: 4,
      groupworkIntensity: 0,
      theoryPracticeRatio: 90,
      lastUpdated: '2025-04-10'
    },
    skills: ['Discrete Math', 'Logic', 'Graph Theory', 'Proofs'],
    impactIndex: 35
  },
  {
    code: 'COMP4500',
    name: 'Advanced Algorithms',
    description: '高级算法主题，包括近似算法、随机算法和计算复杂性',
    credits: 2,
    prerequisites: ['COMP3506'],
    corequisites: [],
    offeringSemesters: ['S1'],
    assessment: {
      assignmentWeight: 40,
      examWeight: 50,
      projectWeight: 10,
      quizWeight: 0
    },
    peerData: {
      sampleSize: 3,
      weeklyHours: 28,
      assignmentDensity: 5,
      examDifficulty: 5,
      groupworkIntensity: 1,
      theoryPracticeRatio: 70,
      lastUpdated: '2025-01-15'
    },
    skills: ['Advanced Algorithms', 'Complexity Theory', 'Optimization', 'Research'],
    impactIndex: 82
  },
  {
    code: 'CSSE3002',
    name: 'The Software Process',
    description: '软件工程过程，学习Agile、DevOps和现代软件开发实践',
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
    impactIndex: 61
  },
  {
    code: 'COMP3301',
    name: 'Operating Systems Architecture',
    description: '操作系统原理与实现，深入理解进程、内存管理和文件系统',
    credits: 2,
    prerequisites: ['CSSE2010', 'COMP2048'],
    corequisites: [],
    offeringSemesters: ['S2'],
    assessment: {
      assignmentWeight: 50,
      examWeight: 40,
      projectWeight: 0,
      quizWeight: 10
    },
    peerData: {
      sampleSize: 35,
      weeklyHours: 20,
      assignmentDensity: 4,
      examDifficulty: 4,
      groupworkIntensity: 1,
      theoryPracticeRatio: 55,
      lastUpdated: '2025-02-18'
    },
    skills: ['Operating Systems', 'C Programming', 'System Programming', 'Concurrency'],
    impactIndex: 54
  }
];

export const mockCareerRoles = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    industry: 'Technology',
    requiredSkills: [
      'OOP',
      'Data Structures',
      'Algorithms',
      'Git',
      'Testing',
      'Agile',
      'Full-Stack Development',
      'Problem Solving'
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    industry: 'Technology',
    requiredSkills: [
      'Python',
      'Machine Learning',
      'Statistics',
      'Data Analysis',
      'SQL',
      'Data Visualization',
      'Research'
    ]
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    industry: 'Technology',
    requiredSkills: [
      'UI/UX Design',
      'User Research',
      'Prototyping',
      'Design Thinking',
      'Figma',
      'React',
      'Team Collaboration'
    ]
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    industry: 'Technology',
    requiredSkills: [
      'DevOps',
      'CI/CD',
      'AWS',
      'Docker',
      'Kubernetes',
      'System Programming',
      'Automation'
    ]
  }
];

export const mockPaths = {
  fastest: {
    totalSemesters: 5,
    totalWorkload: 2080,
    semesters: [
      {
        name: '2025 Semester 2',
        courses: [
          { code: 'CSSE2002', name: 'Programming in the Large', credits: 2, estimatedHours: 234 },
          { code: 'MATH1061', name: 'Discrete Mathematics', credits: 2, estimatedHours: 156 },
          { code: 'INFS3202', name: 'Web Information Systems', credits: 2, estimatedHours: 208 },
          { code: 'STAT2203', name: 'Probability Models', credits: 2, estimatedHours: 182 }
        ]
      },
      {
        name: '2026 Semester 1',
        courses: [
          { code: 'COMP3506', name: 'Algorithms and Data Structures', credits: 2, estimatedHours: 286 },
          { code: 'CSSE3002', name: 'The Software Process', credits: 2, estimatedHours: 182 },
          { code: 'COMP3301', name: 'Operating Systems', credits: 2, estimatedHours: 260 },
          { code: 'ELEC2004', name: 'Networks', credits: 2, estimatedHours: 195 }
        ]
      }
    ]
  },
  balanced: {
    totalSemesters: 6,
    totalWorkload: 2080,
    semesters: [
      {
        name: '2025 Semester 2',
        courses: [
          { code: 'CSSE2002', name: 'Programming in the Large', credits: 2, estimatedHours: 234 },
          { code: 'MATH1061', name: 'Discrete Mathematics', credits: 2, estimatedHours: 156 },
          { code: 'INFS3202', name: 'Web Information Systems', credits: 2, estimatedHours: 208 }
        ]
      },
      {
        name: '2026 Semester 1',
        courses: [
          { code: 'COMP3506', name: 'Algorithms and Data Structures', credits: 2, estimatedHours: 286 },
          { code: 'CSSE3002', name: 'The Software Process', credits: 2, estimatedHours: 182 },
          { code: 'STAT2203', name: 'Probability Models', credits: 2, estimatedHours: 182 }
        ]
      },
      {
        name: '2026 Semester 2',
        courses: [
          { code: 'DECO2800', name: 'Design Computing Studio', credits: 2, estimatedHours: 325 },
          { code: 'COMP3301', name: 'Operating Systems', credits: 2, estimatedHours: 260 }
        ]
      }
    ]
  }
};
