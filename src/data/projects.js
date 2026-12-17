// Fill image, gallery, liveUrl and githubUrl yourself. Empty values are hidden in the UI.
// status: "completed" | "ongoing"  — please verify each one.
export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "wordpress", label: "WordPress" },
  { id: "fullstack", label: "Full-Stack" },

];

export const categoryLabels = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full-Stack",
  wordpress: "WordPress",
};

export const projects = [

  {
    id: "technova",
    title: "Technova",
    category: "frontend",
    description:
        "A technology e-commerce platform with responsive shopping interfaces and comprehensive administrative dashboards.",

    overview:
        "Technova is a web-based technology e-commerce platform designed to provide an intuitive shopping experience and powerful administrative interfaces. The project includes customer-facing pages, product management dashboards, blog management, and organizational management interfaces. Due to company confidentiality policies and intellectual property restrictions, the source code and repository cannot be publicly shared. The project was developed as part of a company-specific assignment and is presented here with respect to the organization's confidentiality requirements.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
    ],

    objectives: [
      "Develop a responsive and user-friendly e-commerce interface.",
      "Build comprehensive administrative dashboards for managing products and blog content.",
      "Create intuitive interfaces for organizational and user management.",
      "Implement frontend authentication and role-based access control.",
    ],

    features: [
      "Responsive e-commerce interfaces",
      "CRM dashboard for customer relationship and business management",
      "Role-based dashboard access",
      "Reusable UI components",
      "Product listing and management interfaces",
      "Product categories and filtering interfaces",
      "Blog management dashboard",
      "User and organizational management interfaces",
      "Authentication and OTP verification interfaces",
      "Token-based authentication management",
      "Role-based dashboard access",
      "REST API integration",
    ],

    responsibilities: [
      {
        area: "Frontend Development",
        items: [
          "Developing responsive and mobile-friendly interfaces using React.js and Next.js.",
          "Building reusable components and maintaining a structured frontend architecture.",
          "Implementing administrative dashboards and management panels.",
          "Developing product management interfaces, including product listings, creation, editing, and deletion.",
          "Building blog management interfaces with pagination and content status filtering.",
          "Implementing authentication flows, including login and OTP verification.",
          "Managing access tokens and integrating authentication into frontend requests.",
          "Implementing role-based access control and permission-aware interfaces.",
          "Integrating frontend components with REST APIs.",
          "Handling API responses, loading states, and error management.",
          "Developing organizational and user management interfaces.",
          "Implementing responsive layouts and improving user experience across different screen sizes.",
        ],
      },
    ],

    image: "/images/projects/technova/technova1.png",
    gallery: [
      "/images/projects/technova/technova2.png",
      "/images/projects/technova/technova3.png",
      "/images/projects/technova/technova4.png",
      "/images/projects/technova/technova5.png",
    ],
    liveUrl: "",
    githubUrl: "",
    status: "in-progress",
    featured: true,
  },


  // {
  //   id: "ieltsway",
  //   title: "IELTSway",
  //   category: "fullstack",
  //   description:
  //       "An IELTS preparation web application built with Next.js, featuring a modern user interface and database integration using Prisma.",
  //
  //   overview:
  //       "IELTSway is an IELTS preparation web application designed to provide users with a structured and user-friendly learning experience. The project features a Next.js frontend and a backend integrated with Prisma for database management. AI-assisted development tools were also used throughout the development process.",
  //
  //   technologies: [
  //     "Next.js",
  //     "React.js",
  //     "JavaScript",
  //     "Prisma ORM",
  //     "SQLite",
  //     "REST API",
  //     "AI-assisted Development",
  //   ],
  //
  //   objectives: [
  //     "Build a modern and user-friendly IELTS preparation platform.",
  //     "Develop a responsive frontend using Next.js.",
  //     "Implement database integration and data management using Prisma ORM.",
  //     "Create a structured application architecture.",
  //     "Leverage AI-assisted development tools to improve development efficiency.",
  //   ],
  //
  //   features: [
  //     "Modern and responsive user interface",
  //     "Next.js application architecture",
  //     "Database integration using Prisma ORM",
  //     "SQLite database management",
  //     "Frontend and backend communication",
  //     "Structured data management",
  //     "User-oriented application design",
  //   ],
  //
  //   responsibilities: [
  //     {
  //       area: "Frontend",
  //       items: [
  //         "Developing the application interface using Next.js and React.js.",
  //         "Building reusable components and maintaining a structured frontend architecture.",
  //         "Creating responsive and user-friendly layouts.",
  //         "Implementing frontend features and application workflows.",
  //         "Handling communication between the frontend and backend.",
  //         "Using AI-assisted development tools to accelerate implementation and problem-solving.",
  //       ],
  //     },
  //     {
  //       area: "Backend",
  //       items: [
  //         "Working with Prisma ORM for database integration and data management.",
  //         "Working with SQLite as the application database.",
  //         "Implementing database models and managing data relationships.",
  //         "Supporting frontend functionality through backend data integration.",
  //       ],
  //     },
  //   ],
  //
  //   image: "",
  //   gallery: [],
  //   liveUrl: "",
  //   githubUrl: "https://github.com/yawssii1384-cmyk/ieltsway.git",
  //   status: "completed",
  //   featured: true,
  // },

  {
    id: "tonalite",
    title: "Tonalite",
    category: "frontend",
    description: "A modern redesign of an existing online art and painting shop.",
    overview:
      "Tonalite is a modern redesign of an existing online art and painting shop, with an e-commerce-inspired interface driven by static product data.",
    technologies: ["Next.js", "React.js", "JavaScript", "Tailwind CSS"],
    objectives: [
      "Redesign an existing art shop with a more attractive interface.",
      "Present products clearly across screen sizes.",
    ],
    features: [
      "Visually focused interface",
      "Product presentation",
      "Responsive layouts",
      "Reusable components",
      "Static product data",
    ],
    responsibilities: [
      {
        area: "Frontend",
        items: [
          "Designing and building the interface.",
          "Creating reusable components.",
          "Implementing responsive layouts.",
          "Working with static product data.",
        ],
      },
    ],
    image: "/images/projects/tonalite/tonalite1.png",
    gallery: [
      "/images/projects/tonalite/tonalite2.png",
      "/images/projects/tonalite/tonalite3.png",
      "/images/projects/tonalite/tonalite4.png",
      "/images/projects/tonalite/tonalite5.png",
        "/images/projects/tonalite/tonalite6.png",
    ],
    liveUrl: "",
    githubUrl: "",
    status: "completed",
    featured: true,
  },

  {
    id: "iran-sweeter",
    title: "Iran Sweeter",
    category: "frontend",

    description:
        "A mobile-first marketplace and local business discovery platform for cakes, sweets, chocolates, coffee shops, and bakeries across Iran, designed and developed from scratch with a strong focus on UI/UX and SEO.",

    overview:
        "Iran Sweeter is a marketplace and local business discovery platform designed to connect users with products and local businesses in the sweets, cakes, chocolate, and coffee industries across Iran. The project was designed and developed from scratch, starting with UI/UX design and followed by frontend implementation using Next.js. It follows a mobile-first approach and focuses on SEO-friendly architecture to improve search engine visibility and user experience. The project is currently under development.Due to company confidentiality policies and intellectual property restrictions, the source code and repository cannot be publicly shared. The project was developed as part of a company-specific assignment and is presented here with respect to the organization's confidentiality requirements.",

    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "React Select",
      "React Quill",
      "Leaflet",
      "React Leaflet",
      "React Icons",
      "React Toastify",
      "SweetAlert2",
    ],

    objectives: [
      "Design and develop a complete marketplace and local business discovery platform from scratch.",
      "Provide an intuitive experience for discovering products and businesses across different cities and neighborhoods.",
      "Create a mobile-first and responsive user experience.",
      "Build an SEO-friendly architecture to improve organic search visibility.",
      "Provide business onboarding and management interfaces.",
      "Develop a scalable and maintainable frontend architecture.",
    ],

    features: [
      "Product discovery and browsing",
      "Local business discovery",
      "Location-based browsing and filtering",
      "City and neighborhood selection",
      "Location selection with geographic coordinates",
      "Product and business category navigation",
      "Business profiles and onboarding interfaces",
      "Business product management interfaces",
      "Authentication and OTP verification interfaces",
      "Administrative dashboard interfaces",
      "Article and blog sections",
      "Responsive and mobile-first layouts",
      "SEO-friendly page architecture",
    ],

    responsibilities: [
      {
        area: "UI/UX Design",
        items: [
          "Designed the complete UI/UX of the platform from scratch without relying on pre-existing design files.",
          "Defined the visual identity, color palette, typography, and overall design system.",
          "Designed user flows, page layouts, and navigation structures.",
          "Created mobile-first layouts with a focus on usability and accessibility.",
          "Designed consistent and reusable interface components.",
          "Designed user experiences for customers, local businesses, and administrative users.",
        ],
      },
      {
        area: "Frontend Development",
        items: [
          "Developing the application using Next.js, React.js, and JavaScript.",
          "Building a structured and reusable component architecture.",
          "Implementing mobile-first and responsive interfaces.",
          "Developing product and local business discovery experiences.",
          "Implementing city and neighborhood selection with location-based URL parameters.",
          "Building product categories, business categories, and navigation components.",
          "Developing business onboarding and product management interfaces.",
          "Implementing customer authentication and OTP verification interfaces.",
          "Developing administrative and business management dashboards.",
          "Building article sections and content-driven pages.",
          "Integrating frontend components with REST APIs.",
          "Handling API requests, loading states, and error management.",
          "Improving accessibility and usability across different screen sizes.",
        ],
      },
      {
        area: "SEO & Performance Optimization",
        items: [
          "Building an SEO-friendly architecture using Next.js App Router.",
          "Implementing page-specific metadata, including titles and meta descriptions.",
          "Structuring content with semantic HTML elements and a logical heading hierarchy.",
          "Creating clean and descriptive URL structures for better crawlability.",
          "Following mobile-first responsive design principles.",
          "Optimizing page content and internal linking structure.",
          "Using descriptive image alt attributes for accessibility and image SEO.",
          "Considering image optimization and loading performance.",
          "Structuring content and category pages to support local SEO.",
          "Focusing on Core Web Vitals and frontend performance optimization.",
        ],
      },
    ],

    image: "/images/projects/iransweeter/iran-sweeter1.png",
    gallery: [
      "/images/projects/iransweeter/iran-sweeter6.png",
      "/images/projects/iransweeter/iran-sweeter2.png",
      "/images/projects/iransweeter/iran-sweeter3.png",
      "/images/projects/iransweeter/iran-sweeter4.png",
      "/images/projects/iransweeter/iran-sweeter5.png",
    ],
    liveUrl: "",
    githubUrl: "",
    status: "in-progress",
    featured: true,
  },
  {
    id: "zentro",
    title: "Zentro",
    category: "frontend",

    description:
        "An accessories online store developed as one of my early frontend projects, featuring a distinctive brown and gold visual identity.",

    overview:
        "Zentro is a frontend e-commerce project focused on online accessories shopping. Developed during my early frontend development experience, the project provided practical experience in building e-commerce interfaces, creating visual identities, and implementing reusable UI components.",

    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
    ],

    objectives: [
      "Gain practical experience in frontend development through an e-commerce project.",
      "Explore visual identity and styling for an accessories online store.",
      "Apply React.js concepts in building interactive user interfaces.",
      "Develop reusable components and responsive layouts.",
    ],

    features: [
      "Accessories product presentation",
      "Brown and gold visual identity",
      "Product listing interfaces",
      "Responsive user interface",
      "Reusable UI components",
      "E-commerce-oriented page layouts",
    ],

    responsibilities: [
      {
        area: "Frontend Development",
        items: [
          "Developing the accessories online store interface using React.js.",
          "Creating the visual identity and styling of the website.",
          "Building reusable UI components.",
          "Implementing product presentation and listing interfaces.",
          "Developing responsive layouts using CSS.",
          "Gaining practical experience with frontend development workflows.",
        ],
      },
    ],

    image: "/images/projects/zentro/zentro1.png",
    gallery: [
      "/images/projects/zentro/zentro2.png",
      "/images/projects/zentro/zentro3.png",
      "/images/projects/zentro/zentro4.png",
      "/images/projects/zentro/zentro5.png",
    ],
    liveUrl: "https://accessories-react.vercel.app/",
    githubUrl: "https://github.com/yawssii1384-cmyk/Accessories-react.git",
    status: "completed",
    featured: false,
  },


  {
    id: "nextel",
    title: "NexTel",
    category: "frontend",

    description:
        "An electronics e-commerce website developed as part of my early frontend development experience during my internship.",

    overview:
        "NexTel is an electronics e-commerce interface developed during my frontend development internship. It was one of my early hands-on projects, providing practical experience with React.js, component-based development, reusable UI elements, and responsive web design.",

    technologies: [
      "React.js",
      "JavaScript",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],

    objectives: [
      "Gain practical experience in frontend development.",
      "Apply React.js concepts in a real-world e-commerce project.",
      "Understand component-based development and reusable UI structures.",
      "Build responsive layouts for different screen sizes.",
    ],

    features: [
      "Electronics product listing interfaces",
      "Product presentation components",
      "Reusable UI components",
      "Responsive page layouts",
      "Bootstrap-based styling",
    ],

    responsibilities: [
      {
        area: "Frontend Development",
        items: [
          "Developing product listing interfaces using React.js.",
          "Building reusable components and organizing UI elements.",
          "Implementing responsive layouts using Bootstrap.",
          "Applying component-based development principles.",
          "Translating design concepts into functional web interfaces.",
          "Gaining practical experience with frontend development workflows.",
        ],
      },
    ],

    image: "/images/projects/nextel/nextel1.png",
    gallery: [
      "/images/projects/nextel/nextel2.png",
      "/images/projects/nextel/nextel3.png",
      "/images/projects/nextel/nextel4.png",
      "/images/projects/nextel/nextel5.png",
    ],
    liveUrl: "https://tech-shop-alpha-bice.vercel.app/",
    githubUrl: "https://github.com/yawssii1384-cmyk/tech-shop.git",
    status: "completed",
    featured: false,
  },
  {
    id: "medica",
    title: "Medica",
    category: "backend",
    description:
        "An AI-powered language learning and assessment platform that enables users to participate in interactive language lessons and examinations while communicating with an AI assistant.",

    overview:
        "Medica is an intelligent language learning platform designed to combine educational content, language assessments, and AI-powered interactions. Users can register, access different learning sessions, participate in language tests, and communicate with an AI assistant throughout their learning experience. I contributed to backend development as part of a collaborative development team.",

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "Postman",
    ],

    objectives: [
      "Support the development of an AI-powered language learning platform.",
      "Design and implement structured database models.",
      "Develop backend functionality and RESTful APIs.",
      "Support user access to educational and assessment features.",
    ],

    features: [
      "User registration and authentication",
      "Interactive language learning sessions",
      "Language assessment and examination sessions",
      "AI-powered conversational interactions",
      "RESTful API architecture",
      "PostgreSQL database integration",
    ],

    responsibilities: [
      {
        area: "Backend Development",
        items: [
          "Designing and implementing database models using Django ORM.",
          "Defining database structures, relationships, and model associations.",
          "Developing assigned backend functionalities using Python and Django.",
          "Implementing parts of RESTful APIs using Django REST Framework.",
          "Working with PostgreSQL for data storage and management.",
          "Testing and validating API endpoints using Postman.",
          "Collaborating with team members on backend implementation and code reviews.",
          "Contributing to the development of an AI-powered application.",
        ],
      },
    ],

    image:"/images/projects/medica/medica4.png",

    gallery: [
        "/images/projects/medica/medica2.png",
      "/images/projects/medica/medica1.jpg",
      "/images/projects/medica/medica3.png",
      "/images/projects/medica/medica5.png",
    ],
    liveUrl: "",
    githubUrl: "",
    status: "completed",
    featured: false,
  },

  {
    id: "strategy-school",
    title: "Strategy School",
    category: "backend",
    description:
        "An AI-powered assistant that provides intelligent answers to user questions based on a collection of predefined knowledge documents.",

    overview:
        "Strategy School is an AI-powered question-answering platform designed to provide users with relevant information based on a curated collection of documents. The AI assistant uses the provided knowledge sources to generate responses to user queries. I contributed to backend development as part of a collaborative team.",

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "Postman",
    ],

    objectives: [
      "Develop backend functionality for an AI-powered knowledge assistant.",
      "Design structured database models and relationships.",
      "Implement RESTful APIs to support application functionality.",
      "Support the integration of document-based AI features.",
    ],

    features: [
      "AI-powered question-answering assistant",
      "Document-based knowledge retrieval",
      "Context-aware responses based on provided documents",
      "RESTful API architecture",
      "PostgreSQL database integration",
    ],

    responsibilities: [
      {
        area: "Backend Development",
        items: [
          "Designing and implementing database models using Django ORM.",
          "Defining database structures and relationships.",
          "Developing assigned backend features using Python and Django.",
          "Implementing parts of RESTful APIs using Django REST Framework.",
          "Working with PostgreSQL for database management.",
          "Testing API endpoints and responses using Postman.",
          "Collaborating with team members on backend development and implementation tasks.",
          "Contributing to backend functionality supporting AI-powered features.",
        ],
      },
    ],

    image:"/images/projects/madrese/madrese3.png",

    gallery: [
      "/images/projects/madrese/madrese2.png",
      "/images/projects/madrese/madrese1.png",
    ],
    liveUrl: "",
    githubUrl: "",
    status: "completed",
    featured: false,
  },

  {
    id: "bayram-crm",
    title: "Bayram CRM",
    category: "backend",
    description:
        "An existing Customer Relationship Management (CRM) system enhanced through additional backend development and requested feature modifications.",

    overview:
        "Bayram CRM is a customer relationship management system that had already been developed before I joined the project. I contributed to its subsequent development by implementing requested modifications, updating existing backend functionality, and addressing assigned development tasks.",

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "Postman",
    ],

    objectives: [
      "Maintain and improve existing backend functionality.",
      "Implement client-requested modifications.",
      "Update existing database models and API functionality when required.",
      "Improve existing application behavior through incremental development.",
    ],

    features: [
      "CRM backend functionality",
      "Existing database model management",
      "RESTful API modifications",
      "Client-requested feature updates",
      "Backend maintenance and improvements",
    ],

    responsibilities: [
      {
        area: "Backend Development & Maintenance",
        items: [
          "Reviewing existing backend code and application structure.",
          "Implementing assigned modifications to existing backend functionality.",
          "Updating database models and relationships when required.",
          "Modifying parts of existing RESTful APIs.",
          "Working with Django ORM and PostgreSQL.",
          "Testing API changes and validating responses using Postman.",
          "Collaborating with team members to review and verify implemented changes.",
        ],
      },
    ],

    image:"/images/projects/bayram/bayram1.png",
    gallery: [
      "/images/projects/bayram/bayram2.png",

    ],
    liveUrl: "",
    githubUrl: "",
    status: "completed",
    featured: false,
  },

  // {
  //   id: "irani-coders",
  //   title: "Irani Coders",
  //   category: "wordpress",
  //   description:
  //       "A website design and development services platform, designed and built using WordPress with a custom UI/UX and SEO-focused content structure.",
  //
  //   overview:
  //       "Irani Coders is a website promoting web design and development services. I was responsible for designing the website's UI/UX and implementing its pages using WordPress. The website included a homepage, an About Us page, and article sections with structured content and dedicated landing pages. I also worked on its search engine optimization.",
  //
  //   technologies: [
  //     "WordPress",
  //     "Elementor",
  //     "HTML5",
  //     "CSS3",
  //     "JavaScript",
  //     "SEO",
  //   ],
  //
  //   objectives: [
  //     "Design and develop a professional website for promoting web design services.",
  //     "Create a consistent visual identity and user-friendly interface.",
  //     "Build structured content and article pages.",
  //     "Improve website visibility through SEO practices.",
  //   ],
  //
  //   features: [
  //     "Custom UI/UX design",
  //     "Homepage and About Us page",
  //     "Article and content pages",
  //     "Structured landing pages",
  //     "WordPress-based content management",
  //     "SEO-focused website structure",
  //     "Responsive page layouts",
  //   ],
  //
  //   responsibilities: [
  //     {
  //       area: "UI/UX Design & WordPress Development",
  //       items: [
  //         "Designing the website's UI/UX and overall visual identity from scratch.",
  //         "Planning page layouts, navigation, and content structure.",
  //         "Building and customizing website pages using WordPress and Elementor.",
  //         "Implementing custom styling using CSS and frontend technologies.",
  //         "Creating structured article and landing pages.",
  //         "Ensuring responsive layouts across different screen sizes.",
  //       ],
  //     },
  //     {
  //       area: "SEO",
  //       items: [
  //         "Working on on-page SEO optimization.",
  //         "Structuring website content and headings for search engines.",
  //         "Improving page structure and internal content organization.",
  //         "Optimizing website pages to support organic search visibility.",
  //       ],
  //     },
  //   ],
  //
  //   image: "",
  //   gallery: [],
  //   liveUrl: "",
  //   githubUrl: "",
  //   status: "completed",
  //   featured: false,
  // },

  {
    id: "lawyer-elementor-templates",
    title: "Lawyer Website Templates",
    category: "wordpress",
    description:
        "A collection of three WordPress website templates designed for lawyers and legal professionals using Elementor.",

    overview:
        "This project consists of approximately three different website templates created for lawyers and legal professionals. The templates were designed to provide ready-to-use website layouts that individual lawyers could customize and use for their professional online presence.",

    technologies: [
      "WordPress",
      "Elementor",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],

    objectives: [
      "Create reusable website templates for legal professionals.",
      "Design professional layouts suitable for lawyer websites.",
      "Provide customizable page structures using Elementor.",
      "Build responsive templates that can be adapted to different legal professionals.",
    ],

    features: [
      "Approximately three distinct website templates",
      "Professional layouts for lawyers",
      "Elementor-based page building",
      "Customizable website sections",
      "Reusable page structures",
      "Responsive layouts",
    ],

    responsibilities: [
      {
        area: "WordPress & Elementor Development",
        items: [
          "Designing and building multiple website templates for lawyers.",
          "Creating different visual layouts and page structures.",
          "Implementing website pages using WordPress and Elementor.",
          "Customizing page sections and design elements.",
          "Applying custom CSS for layout and styling adjustments.",
          "Building reusable and customizable website structures.",
          "Ensuring responsive behavior across different screen sizes.",
        ],
      },
    ],

    image: "/images/projects/laywer/laywer1.jpeg",
    gallery: [
      "/images/projects/laywer/laywer2.jpeg",
      "/images/projects/laywer/laywer3.jpeg",
      "/images/projects/laywer/laywer4.jpeg",
      "/images/projects/laywer/laywer5.jpeg",
      "/images/projects/laywer/laywer6.jpeg",

    ],
    liveUrl: "",
    githubUrl: "",
    status: "completed",
    featured: false,
  },


];

export function getProject(id) {
  return projects.find((p) => p.id === id);
}

export function getRelatedProjects(project, count = 3) {
  const others = projects.filter((p) => p.id !== project.id);
  const same = others.filter((p) => p.category === project.category);
  const rest = others.filter((p) => p.category !== project.category);
  return [...same, ...rest].slice(0, count);
}
