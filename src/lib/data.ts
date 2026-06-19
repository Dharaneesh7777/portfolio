// ============================================================
// Portfolio Data — Single source of truth for all content
// Edit this file to customize your portfolio
// ============================================================

export const siteConfig = {
  name: "DHARANEESH",
  title: "DHARANEESH | IT Support & System Administrator Portfolio",
  description:
    "Professional portfolio showcasing networking, system administration, cloud security, cybersecurity, AI-based security projects, and Cisco Networking Academy certifications.",
  url: "https://dharaneesh.dev",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroData = {
  greeting: "Hi, I'm",
  name: "DHARANEESH",
  roles: [
    "System Administrator",
    "Network Administrator",
    "IT Support Engineer",
  ],
  description:
    "Motivated IT professional with expertise in networking, system administration, cloud security, and cybersecurity. Passionate about building secure, scalable, and reliable IT infrastructure while solving real-world technical challenges.",
  resumeUrl: "/resume.pdf",
};

export const aboutData = {
  text: "I am an aspiring IT professional passionate about IT infrastructure, networking, cybersecurity, and cloud technologies. My interests include Windows Server administration, Linux systems, Cisco networking, cloud security, and AI-driven security solutions. I enjoy building practical projects that solve real-world problems while continuously expanding my technical expertise.",
  stats: [
    { label: "Projects Completed", value: "4+", icon: "FolderKanban" },
    { label: "Certifications", value: "2+", icon: "Award" },
    { label: "Technologies Learned", value: "20+", icon: "Cpu" },
    { label: "Learning Journey", value: "Ongoing", icon: "TrendingUp" },
  ] as const,
};

export const skillCategories = [
  {
    title: "Networking",
    icon: "Network",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "TCP/IP" },
      { name: "Routing" },
      { name: "Switching" },
      { name: "VLAN" },
      { name: "DNS" },
      { name: "DHCP" },
    ],
  },
  {
    title: "System Administration",
    icon: "Server",
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "Windows" },
      { name: "Linux" },
      { name: "Active Directory" },
      { name: "Group Policy" },
      { name: "PowerShell" },
    ],
  },
  {
    title: "Cloud",
    icon: "Cloud",
    color: "from-sky-500 to-blue-500",
    skills: [
      { name: "Cloud Storage" },
      { name: "Azure Fundamentals" },
      { name: "Multi-Cloud Concepts" },
    ],
  },
  {
    title: "Cybersecurity",
    icon: "Shield",
    color: "from-emerald-500 to-green-500",
    skills: [
      { name: "Ransomware Detection" },
      { name: "Data Security" },
      { name: "Access Control" },
      { name: "Encryption" },
    ],
  },
  {
    title: "Programming",
    icon: "Code",
    color: "from-orange-500 to-amber-500",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "SQL" },
    ],
  },
  {
    title: "Tools",
    icon: "Wrench",
    color: "from-rose-500 to-pink-500",
    skills: [
      { name: "Cisco Packet Tracer" },
      { name: "VMware" },
      { name: "VirtualBox" },
      { name: "Git" },
      { name: "GitHub" },
    ],
  },
];

export const certifications = [
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    description:
      "Successfully completed foundational networking concepts including IP addressing, Ethernet, routing basics, networking models, and troubleshooting.",
    date: "2024",
    credentialUrl: "#",
  },
  {
    title: "Network Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    description:
      "Learned router and switch configuration, device management, CLI operations, network setup, and initial device deployment.",
    date: "2024",
    credentialUrl: "#",
  },
];

export const projects = [
  {
    title: "Secure Multi-Cloud Storage System",
    description:
      "Designed and developed a secure multi-cloud storage architecture that distributes data across multiple cloud providers to improve availability, redundancy, scalability, and fault tolerance while maintaining data security.",
    tech: ["Cloud Computing", "Encryption", "Distributed Storage"],
    github: "#",
    live: "#",
    status: "completed" as const,
  },
  {
    title: "Data Security with Third-Party Auditor in Cloud Storage",
    description:
      "Implemented a cloud data security model using a trusted third-party auditor for integrity verification while ensuring privacy-preserving auditing and secure cloud storage management.",
    tech: ["Cloud Security", "Encryption", "Data Integrity"],
    github: "#",
    live: "#",
    status: "completed" as const,
  },
  {
    title: "AI-Based Ransomware Detection System",
    description:
      "Developed an intelligent ransomware detection system using AI and machine learning concepts to identify suspicious behavior patterns and enhance proactive cyber defense mechanisms.",
    tech: ["Artificial Intelligence", "Cybersecurity", "Python"],
    github: "#",
    live: "#",
    status: "completed" as const,
  },
  {
    title: "Network Management System",
    description:
      "Developing a centralized network management platform capable of monitoring network devices, tracking performance metrics, managing configurations, and improving enterprise network administration efficiency.",
    tech: ["Networking", "Monitoring", "System Administration"],
    github: "#",
    live: "#",
    status: "in-progress" as const,
  },
];

export const experience = [
  {
    role: "Aspiring IT Professional",
    company: "Self-Directed Learning",
    period: "Present",
    description:
      "Building practical expertise through academic projects, networking labs, Cisco certifications, and continuous hands-on learning in system administration, cloud computing, cybersecurity, and enterprise networking.",
    highlights: [
      "Completed Cisco Networking Academy certifications",
      "Built practical projects in cloud security and AI",
      "Hands-on experience with enterprise networking tools",
      "Continuous learning in cybersecurity and system administration",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    period: "3rd Year (Pursuing)",
    focusAreas: [
      "Information Technology",
      "System Administration",
      "Network Infrastructure",
      "Software Engineering",
    ],
  },
  {
    degree: "Diploma in Communication and Computer Networking",
    period: "2022 – 2025",
    focusAreas: [
      "Computer Networking",
      "Data Communication",
      "Routing & Switching",
      "Network Protocols",
    ],
  },
];

export const achievements = {
  counters: [
    { label: "Projects", value: 4, suffix: "+" },
    { label: "Cisco Certifications", value: 2, suffix: "" },
  ],
  domains: [
    "Networking",
    "System Administration",
    "Cloud Security",
    "Cybersecurity",
    "AI Security",
  ],
};

export const contactData = {
  email: "dharaneesh414@gmail.com",
  location: "India",
  social: {
    linkedin: "https://www.linkedin.com/in/dharaneesh-y-09776333a",
    github: "https://github.com/Dharaneesh7777",
  },
};
