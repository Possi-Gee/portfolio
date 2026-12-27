/**
 * PossiGeeTech Solutions — Editable Portfolio Data
 * Update this file to add projects, configure contact endpoints,
 * set skill proficiency levels, or replace sample placeholders.
 */

window.PORTFOLIO_DATA = {
  siteConfig: {
    brandName: "PossiGeeTech Solutions",
    ownerName: "Michael Ofori (PossiGee)",
    title: "Information Technology | Web & Mobile Development | Digital Design",
    availability: "Available for Projects & Collaborations",
    location: "Ghana",
    email: "possigee96@gmail.com",
    whatsappNumber: "233509349675",
    phones: ["0509349675", "0534679512"],
    contactEndpoint: "https://formsubmit.co/ajax/1f822a4ad5f526f64a97f55bc04f5eaa",
    socials: [
      { label: "GitHub", url: "https://github.com/Possi-Gee" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/ofori-michael-74bb773b4/" },
      { label: "Instagram", url: "https://instagram.com/possi_gee_23" },
      { label: "TikTok", url: "https://tiktok.com/@possi_gee_23" }
    ],
    stats: [
      { value: 100, suffix: "+", label: "Satisfied Clients" },
      { value: 500, suffix: "+", label: "Completed Projects" }
    ]
  },

  skills: [
    {
      category: "Frontend",
      icon: "code",
      proficiency: null, // Optional: set 0-100 when ready to display exact percentage
      items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Responsive UI", "Tailwind CSS"]
    },
    {
      category: "Backend",
      icon: "server",
      proficiency: null,
      items: ["Node.js", "REST APIs", "Databases", "Authentication", "Server Architecture"]
    },
    {
      category: "Mobile Development",
      icon: "smartphone",
      proficiency: null,
      items: ["Flutter", "Dart", "Cross-Platform Apps", "Mobile UI Patterns", "State Management"]
    },
    {
      category: "Design",
      icon: "palette",
      proficiency: null,
      items: ["Figma", "UI/UX Design", "Adobe Creative Suite", "Brand Identity", "Graphic Design"]
    },
    {
      category: "Cloud & Tools",
      icon: "cloud",
      proficiency: null,
      items: ["Firebase", "Git", "GitHub", "Cloud Deployment", "CI/CD Workflows"]
    },
    {
      category: "Artificial Intelligence",
      icon: "sparkles",
      proficiency: null,
      items: ["AI Integrations", "Intelligent Automation", "LLM Workflows", "AI-Powered Apps"]
    }
  ],

  services: [
    {
      title: "Website Design & Development",
      icon: "globe",
      description:
        "Fast, responsive, and conversion-focused websites and web applications tailored to your brand and business goals.",
      deliverables: [
        "Custom UI & Responsive Layout",
        "Clean, Maintainable Frontend & Backend Code",
        "SEO-Ready Structure & Performance Optimization"
      ],
      details:
        "Ideal for businesses, startups, and personal brands looking for a credible digital presence or full-stack web platform."
    },
    {
      title: "Mobile App Development",
      icon: "smartphone",
      description:
        "Cross-platform Android and iOS mobile applications engineered for smooth performance and intuitive user journeys.",
      deliverables: [
        "Flutter Cross-Platform Codebase",
        "API & Firebase Integration",
        "App Store & Play Store Readiness"
      ],
      details:
        "Built from wireframes to production-ready mobile builds with real-time data, notifications, and clean architecture."
    },
    {
      title: "UI/UX Design",
      icon: "layout",
      description:
        "User-centered product interfaces, wireframes, and interactive prototypes that simplify complex workflows.",
      deliverables: [
        "User Flows & Wireframes",
        "Interactive Figma Prototypes",
        "Reusable Design Systems"
      ],
      details:
        "Focused on clarity, accessibility, and effortless usability across desktop and mobile viewports."
    },
    {
      title: "Graphics Design & Branding",
      icon: "palette",
      description:
        "Visual identities, campaign creatives, and marketing assets that communicate clearly and attract the right audience.",
      deliverables: [
        "Brand Identity & Logo Systems",
        "Social Media & Ad Creatives",
        "Print & Digital Marketing Collateral"
      ],
      details:
        "Designed to help brands stand out visually while driving measurable engagement and customer inquiries."
    },
    {
      title: "Digital Marketing",
      icon: "megaphone",
      description:
        "Strategic digital campaigns and creative direction that connect your brand with high-intent audiences.",
      deliverables: [
        "Campaign Creative Direction",
        "Audience & Funnel Strategy",
        "Conversion-Focused Visual Messaging"
      ],
      details:
        "Combines compelling design with clear positioning to turn attention into real business outcomes."
    },
    {
      title: "Cloud Solutions",
      icon: "cloud",
      description:
        "Reliable cloud hosting, database setup, authentication, and scalable deployment pipelines for modern applications.",
      deliverables: [
        "Firebase & Cloud Backend Setup",
        "Secure Auth & Storage Rules",
        "Production Hosting & Domain Configuration"
      ],
      details:
        "Ensures your applications remain fast, secure, and ready to scale as user demand grows."
    },
    {
      title: "AI Integration & Automation",
      icon: "sparkles",
      description:
        "Practical AI features and workflow automations that save time, assist users, and modernize business operations.",
      deliverables: [
        "AI Assistant & API Integration",
        "Automated Content & Data Workflows",
        "Smart Search & Recommendation Features"
      ],
      details:
        "Tailored AI implementations focused on real utility, reliability, and seamless user experience."
    }
  ],

  projects: [
    {
      id: "campus-bite",
      name: "CampusBite",
      category: "Web Applications",
      filterTags: ["Web Applications", "Mobile Applications", "UI/UX Designs"],
      status: "Live",
      shortDescription:
        "Campus Food Ordering & Delivery Platform connecting university students with campus food vendors for fast, convenient meal ordering.",
      problemSolved:
        "Reduces long queues at campus eateries and streamlines order management for student vendors by providing a centralized digital ordering and delivery workflow.",
      features: [
        "Vendor menus with real-time item availability",
        "Streamlined cart, checkout, and order tracking",
        "Campus-focused delivery coordination"
      ],
      technologies: ["React", "Node.js", "Firebase", "UI/UX Design"],
      liveUrl: "https://campusbite.online",
      sourceUrl: ""
    },
    {
      id: "wastelink",
      name: "WasteLink",
      category: "Web Applications",
      filterTags: ["Web Applications", "Mobile Applications", "UI/UX Designs"],
      status: "Live",
      shortDescription:
        "Waste Collection and Management Platform designed to modernize pickup scheduling, tracking, and community sanitation coordination.",
      problemSolved:
        "Addresses missed pickups and inefficient waste-collection routing by connecting households, collectors, and administrators on one coordinated platform.",
      features: [
        "Scheduled waste pickup requests & status updates",
        "Collector route and task coordination",
        "Cleaner reporting for communities and operators"
      ],
      technologies: ["Web App", "Firebase", "Cloud Functions", "UI/UX Design"],
      liveUrl: "https://waste-linkgh.vercel.app",
      sourceUrl: ""
    },
    {
      id: "marina-nixon",
      name: "Marina Nixon",
      category: "Web Applications",
      filterTags: ["Web Applications", "UI/UX Designs", "Graphics & Branding"],
      status: "Live",
      shortDescription:
        "Modern e-commerce clothing storefront designed for seamless product discovery, collections browsing, and online shopping.",
      problemSolved:
        "Gives a fashion & apparel brand a polished, mobile-friendly digital storefront that showcases collections clearly and converts visitors into shoppers.",
      features: [
        "Curated apparel catalog & product showcase",
        "Responsive shopping & cart experience",
        "Brand-aligned visual presentation"
      ],
      technologies: ["E-Commerce", "Frontend", "UI/UX Design"],
      liveUrl: "https://marina-nixon.vercel.app",
      sourceUrl: ""
    },
    {
      id: "jaytel-classic-store",
      name: "Jaytel Classic Store",
      category: "Web Applications",
      filterTags: ["Web Applications", "UI/UX Designs", "Graphics & Branding"],
      status: "Live",
      shortDescription:
        "Online cosmetic store built to showcase beauty & skincare products with an inviting, conversion-focused shopping experience.",
      problemSolved:
        "Replaces manual DM-only ordering with an organized online cosmetic storefront where customers can browse products and shop effortlessly.",
      features: [
        "Cosmetic & beauty product catalog",
        "Clean product cards & mobile-first layout",
        "Fast, modern storefront deployment"
      ],
      technologies: ["E-Commerce", "Frontend", "UI/UX Design"],
      liveUrl: "https://jaytel-classic-store.vercel.app",
      sourceUrl: ""
    },
    {
      id: "bisty-o",
      name: "Bisty O",
      category: "Web & Mobile Application Development",
      filterTags: ["Web Applications", "Mobile Applications", "UI/UX Designs"],
      status: "Live",
      shortDescription:
        "Smart barbershop management and digital queue-booking platform designed to modernize traditional barbershop operations in Ghana.",
      problemSolved:
        "Addresses long waiting times, inefficient customer management, manual financial record-keeping, and unclear service pricing with real-time queue booking and multi-role business management.",
      features: [
        "Remote queue booking and real-time queue tracking",
        "Digital service catalogue and transparent pricing",
        "Customer notifications and queue updates",
        "Multi-barber and staff management",
        "Digital payment and transaction records",
        "Revenue monitoring and business analytics",
        "Dedicated customer, receptionist, owner, and super-admin interfaces"
      ],
      role: "Product Concept, UI/UX Design, Frontend Development & System Architecture",
      vision:
        "To make barbershop services more convenient for customers while helping traditional barbershops embrace smarter, more efficient business management.",
      technologies: ["Web App", "Mobile App", "UI/UX Design", "System Architecture"],
      liveUrl: "https://safersahel.web.app",
      sourceUrl: ""
    }
  ],

  experience: [
    {
      type: "Creative & Digital Solutions",
      period: "Ongoing",
      title: "Founder & Creative Technologist — PossiGeeTech Solutions",
      description:
        "Leading software development, UI/UX design, brand identity, and digital solutions for businesses and startups."
    },
    {
      type: "Major Projects",
      period: "Live Deployments",
      title: "CampusBite, WasteLink, Bisty O, Marina Nixon & Jaytel Classic Store",
      description:
        "Designed and shipped live web platforms spanning campus food delivery, waste management, barbershop queue management, and e-commerce."
    },
    {
      type: "Education",
      period: "Ghana Communication Technology University (GCTU)",
      title: "Information Technology",
      description:
        "Relevant study areas include software development, database systems, computer architecture, operating systems, and information technology."
    }
  ],

  reviews: [
    {
      initials: "JM",
      name: "James Mensah",
      role: "Business Owner · Website Development",
      rating: 5,
      quote:
        "PossiGee understood what I wanted and transformed my ideas into a clean, professional digital experience. The attention to detail and overall design quality really stood out."
    },
    {
      initials: "SA",
      name: "Sarah Agyeman",
      role: "Entrepreneur · UI/UX Design",
      rating: 5,
      quote:
        "The design process was impressive. Everything was thoughtfully arranged, easy to understand and visually appealing. I particularly appreciated the modern approach."
    },
    {
      initials: "DO",
      name: "Daniel Owusu",
      role: "Project Collaborator · Mobile Development",
      rating: 5,
      quote:
        "Working together on a technology project showed me how important planning and creativity are. PossiGee consistently brought innovative ideas and solutions to the table."
    },
    {
      initials: "EO",
      name: "Emmanuel Osei",
      role: "Business Operator · Digital Solutions",
      rating: 5,
      quote:
        "I appreciate the effort put into understanding business needs before developing a solution. The approach combines creativity with practical thinking."
    },
    {
      initials: "GA",
      name: "Grace Asante",
      role: "Student · Application Development",
      rating: 5,
      quote:
        "The application concept was well thought out, with features that address real problems. I liked how the interface made the overall experience straightforward."
    },
    {
      initials: "KB",
      name: "Kwame Boateng",
      role: "Small Business Owner · Graphic Design",
      rating: 5,
      quote:
        "The visual direction was modern and memorable. The designs communicated the brand identity clearly and gave the business a more professional appearance."
    },
    {
      initials: "MA",
      name: "Michael Asare",
      role: "Project Partner · Web Development",
      rating: 5,
      quote:
        "PossiGee has a strong understanding of modern web technologies and user experience. His ability to turn complex ideas into structured digital products is impressive."
    },
    {
      initials: "NA",
      name: "Nana Adjei",
      role: "Technology Enthusiast · Software Development",
      rating: 5,
      quote:
        "What stands out is the focus on solving actual problems rather than just building applications. The ideas are practical, ambitious and innovative."
    },
    {
      initials: "RA",
      name: "Rita Appiah",
      role: "Creative Professional · Brand Design",
      rating: 5,
      quote:
        "The combination of creativity, simplicity and professionalism makes the work stand out. I appreciate the effort that goes into making every design purposeful."
    },
    {
      initials: "FO",
      name: "Frederick Oppong",
      role: "Collaborator · Technology Solutions",
      rating: 5,
      quote:
        "From the initial ideas to the technical direction, the work reflects dedication and a genuine interest in building useful technology solutions."
    }
  ],

  faq: [
    {
      question: "What services does PossiGeeTech Solutions offer?",
      answer:
        "PossiGeeTech Solutions provides end-to-end Website Design & Development, Mobile App Development, UI/UX Design, Graphics Design & Branding, Digital Marketing, Cloud Solutions, and AI Integration & Automation."
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Timelines depend on scope. Brand identity and marketing creatives typically take a few days to two weeks, while custom websites and full-stack web or mobile applications range from two to eight+ weeks."
    },
    {
      question: "How is project pricing structured?",
      answer:
        "Pricing is tailored to project scope, complexity, and deliverables—available as fixed-scope packages or milestone-based engagements. Reach out via the contact form or WhatsApp for a tailored quote."
    },
    {
      question: "Do you work with international clients outside Ghana?",
      answer:
        "Yes. While based in Ghana, PossiGeeTech Solutions collaborates remotely with clients and teams worldwide using modern communication, design, and cloud collaboration tools."
    },
    {
      question: "What does your collaboration process look like?",
      answer:
        "Every project starts with a discovery call or brief to align on goals, followed by wireframes/concepts, iterative builds with regular check-ins, testing, and final launch."
    },
    {
      question: "Do you offer post-launch support and maintenance?",
      answer:
        "Yes. Ongoing maintenance, performance updates, feature additions, and creative retainers are available after launch so your product continues to run smoothly."
    }
  ]
};

