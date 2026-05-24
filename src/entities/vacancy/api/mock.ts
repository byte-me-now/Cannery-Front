import type { Vacancy } from "src/entities/vacancy/model/types.ts";

export const vacancies: Vacancy[] = [
  {
    id: "1",
    title: "Production Manager",
    category: "Production",
    location: "Moscow, Russia",
    shortDescription:
      "Lead factory operations and improve manufacturing efficiency.",
    fullDescription: {
      about:
        "We are looking for a strong production manager to oversee daily factory processes and maintain operational stability.",

      responsibilities: [
        "Manage production workflows",
        "Coordinate factory teams",
        "Monitor production efficiency",
      ],

      requirements: [
        "Experience in manufacturing",
        "Leadership skills",
        "Ability to solve operational problems",
      ],

      weOffer: [
        "Stable salary",
        "Career growth",
        "Modern production facilities",
      ],
    },
    postedAt: "2026-05-20",
  },

  {
    id: "2",
    title: "Logistics Coordinator",
    category: "Logistics",
    location: "Saint Petersburg, Russia",
    shortDescription:
      "Coordinate warehouse deliveries and transportation processes.",
    fullDescription: {
      about:
        "Join our logistics team and help optimize transportation routes and warehouse operations.",

      responsibilities: [
        "Track shipments",
        "Work with suppliers",
        "Prepare logistics reports",
      ],

      requirements: [
        "Attention to detail",
        "Communication skills",
        "Basic logistics knowledge",
      ],

      weOffer: ["Flexible schedule", "Friendly team", "Corporate benefits"],
    },
    postedAt: "2026-05-18",
  },

  {
    id: "3",
    title: "Quality Assurance Specialist",
    category: "Quality Control",
    location: "Kazan, Russia",
    shortDescription:
      "Ensure product quality and compliance with factory standards.",
    fullDescription: {
      about:
        "We need a specialist who will maintain high product quality standards across all production lines.",

      responsibilities: [
        "Inspect products",
        "Prepare quality reports",
        "Monitor production standards",
      ],

      requirements: [
        "Analytical mindset",
        "Experience in QA",
        "Understanding of food production",
      ],

      weOffer: ["Official employment", "Paid vacation", "Growth opportunities"],
    },
    postedAt: "2026-05-16",
  },

  {
    id: "4",
    title: "Frontend Developer",
    category: "IT",
    location: "Remote",
    shortDescription:
      "Develop internal tools and modern web interfaces for the company.",
    fullDescription: {
      about:
        "We are expanding our internal digital systems and looking for a frontend developer to join the team.",

      responsibilities: [
        "Build React applications",
        "Maintain UI components",
        "Collaborate with backend developers",
      ],

      requirements: [
        "React knowledge",
        "TypeScript basics",
        "Understanding of REST APIs",
      ],

      weOffer: [
        "Remote work",
        "Flexible hours",
        "Interesting internal projects",
      ],
    },
    postedAt: "2026-05-14",
  },

  {
    id: "5",
    title: "HR Manager",
    category: "Human Resources",
    location: "Ufa, Russia",
    shortDescription:
      "Help manage hiring processes and employee communication.",
    fullDescription: {
      about:
        "We are searching for an HR manager who can improve hiring efficiency and employee engagement.",

      responsibilities: [
        "Conduct interviews",
        "Manage onboarding",
        "Coordinate employee records",
      ],

      requirements: [
        "Strong communication skills",
        "HR experience",
        "Organizational skills",
      ],

      weOffer: [
        "Comfortable office",
        "Professional development",
        "Supportive environment",
      ],
    },
    postedAt: "2026-05-12",
  },

  {
    id: "6",
    title: "Warehouse Operator",
    category: "Warehouse",
    location: "Novosibirsk, Russia",
    shortDescription: "Handle inventory operations and warehouse organization.",
    fullDescription: {
      about:
        "We are looking for a warehouse operator to maintain inventory accuracy and organization.",

      responsibilities: [
        "Receive shipments",
        "Organize inventory",
        "Prepare goods for delivery",
      ],

      requirements: [
        "Physical endurance",
        "Responsibility",
        "Basic warehouse experience",
      ],

      weOffer: ["Shift schedule", "Stable income", "Friendly team"],
    },
    postedAt: "2026-05-11",
  },

  {
    id: "7",
    title: "Marketing Specialist",
    category: "Marketing",
    location: "Yekaterinburg, Russia",
    shortDescription:
      "Promote the company brand and improve online visibility.",
    fullDescription: {
      about:
        "We are growing our online presence and need a marketing specialist to support digital campaigns.",

      responsibilities: [
        "Create marketing campaigns",
        "Analyze audience metrics",
        "Manage social media",
      ],

      requirements: [
        "Creativity",
        "Marketing experience",
        "Content creation skills",
      ],

      weOffer: [
        "Creative environment",
        "Flexible workflow",
        "Career opportunities",
      ],
    },
    postedAt: "2026-05-09",
  },

  {
    id: "8",
    title: "Factory Electrician",
    category: "Maintenance",
    location: "Chelyabinsk, Russia",
    shortDescription: "Maintain electrical systems and factory equipment.",
    fullDescription: {
      about:
        "We are seeking an experienced electrician to ensure stable operation of factory systems.",

      responsibilities: [
        "Repair equipment",
        "Inspect electrical systems",
        "Prevent technical failures",
      ],

      requirements: [
        "Electrical certification",
        "Technical skills",
        "Experience with industrial systems",
      ],

      weOffer: ["Reliable salary", "Modern equipment", "Long-term employment"],
    },
    postedAt: "2026-05-07",
  },

  {
    id: "9",
    title: "Accountant",
    category: "Accounting",
    location: "Samara, Russia",
    shortDescription:
      "Manage financial records and support accounting operations.",
    fullDescription: {
      about:
        "We are looking for a detail-oriented accountant to manage financial reporting and documentation.",

      responsibilities: [
        "Prepare financial reports",
        "Process invoices",
        "Maintain accounting records",
      ],

      requirements: [
        "Accounting knowledge",
        "Attention to detail",
        "Experience with spreadsheets",
      ],

      weOffer: [
        "Official employment",
        "Stable schedule",
        "Professional growth",
      ],
    },
    postedAt: "2026-05-05",
  },

  {
    id: "10",
    title: "Supply Chain Analyst",
    category: "Supply Chain",
    location: "Nizhny Novgorod, Russia",
    shortDescription:
      "Analyze supply chain performance and optimize processes.",
    fullDescription: {
      about:
        "Join our supply chain department to improve operational efficiency and supplier coordination.",

      responsibilities: [
        "Analyze logistics data",
        "Optimize supply processes",
        "Coordinate with suppliers",
      ],

      requirements: [
        "Analytical thinking",
        "Excel skills",
        "Supply chain understanding",
      ],

      weOffer: ["Career growth", "Modern office", "Interesting challenges"],
    },
    postedAt: "2026-05-03",
  },
];
