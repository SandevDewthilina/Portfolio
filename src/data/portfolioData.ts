export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  about: string;
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: Skill[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Sandev Kuruppu",
    title: "Software Engineer",
    email: "sandevdewthilina2000@gmail.com",
    phone: "+94-76-4893581",
    location: "Panadura, Sri Lanka",
    linkedin: "https://linkedin.com/in/sandev-dewthilina",
    github: "https://github.com/SandevDewthilina",
    website: "https://sandevkuruppu.com"
  },
  about: "Software & DevOps Engineer, Computer Science and Engineering graduate, holding the AWS Certified Solutions Architect – Associate credential. Skilled in Kubernetes, cloud infrastructure, and software engineering practices, with a strong eagerness to contribute to impactful projects while continuously deepening technical expertise.",
  experience: [
    {
      title: "Software Engineer, DevOps",
      company: "H2O.ai",
      location: "Mountain View, USA",
      period: "Jul 2025 - Present",
      description: [
        "Managed multi-cloud deployments (AWS, Azure, GCP) with a focus on security, scalability, reliability, and cost optimization",
        "Built GitOps workflows to improve deployment consistency and automate internal developer platforms",
        "Enhanced cloud security through optimized configurations and compliance best practices in collaboration with CrowdStrike",
        "Utilized CUDA and Docker to support high-performance GPU workloads with secure, optimized container images"
      ]
    },
    {
      title: "Software Engineer, DevOps (Part-time)",
      company: "H2O.ai",
      location: "Mountain View, USA",
      period: "Jun 2024 - Jun 2025",
      description: [
        "Managed Kubernetes clusters and automated infrastructure using Terraform, Ansible, and Helm",
        "Contributed to cloud administration and conducted critical data migration processes from on-prem to cloud"
      ]
    },
    {
      title: "Software Engineer, DevOps Intern",
      company: "H2O.ai",
      location: "Mountain View, USA",
      period: "Nov 2023 - Jun 2024",
      description: [
        "Contributed to CI/CD processes, deployments, automation, and on-prem data center management"
      ]
    },
    {
      title: "Co-Founder, Full Stack Developer",
      company: "ECODE IT",
      location: "Colombo, Sri Lanka",
      period: "Nov 2020 - Aug 2024",
      description: [
        "Designed and developed an end-to-end Human Resource Management System (web, mobile, and desktop)"
      ]
    },
    {
      title: "Mobile Application Developer",
      company: "Evision Microsystems (Pvt) Ltd",
      location: "Panadura, Sri Lanka",
      period: "Jan 2020 - Jul 2021",
      description: [
        "Developed native Android apps in Java with features such as geolocation tracking and real-time chat"
      ]
    }
  ],
  education: [
    {
      degree: "BSc Eng Hons, Computer Science & Engineering",
      institution: "University of Moratuwa",
      location: "Moratuwa, Sri Lanka",
      period: "Jul 2021 - Jul 2025",
      details: "GPA: 3.72 (First Class), Minor in Mathematics, Dean's List (Semesters 2 & 8), Mahapola Scholarship"
    },
    {
      degree: "GCE A/L - Mathematics Stream",
      institution: "D.S. Senanayake College",
      location: "Colombo, Sri Lanka",
      period: "2011 - 2019",
      details: "Z-Score: 2.753 (District Rank 18, Island Rank 56)"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      year: "2024"
    },
    {
      name: "HashiCorp Certified: Terraform Associate",
      issuer: "HashiCorp",
      year: "2024"
    },
    {
      name: "Java Application Development using Java SE",
      issuer: "UCSC",
      year: "2020"
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript", "TypeScript", "Python", "C#", "SQL"]
    },
    {
      category: "Frontend",
      items: ["React JS", ".NET Core", "Material UI", "HTML", "CSS", "Bootstrap", "Tailwind"]
    },
    {
      category: "Backend",
      items: ["Express JS", "FastAPI", ".NET Core", "RabbitMQ", "Microservices"]
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MySQL", "SQLite", "Aurora", "DynamoDB", "ClickHouse", "Neo4j"]
    },
    {
      category: "DevOps",
      items: ["Kubernetes", "Docker", "Terraform", "Helm", "Ansible", "GitHub Actions", "Jenkins"]
    },
    {
      category: "Cloud",
      items: ["AWS", "Azure", "GCP", "DigitalOcean", "Firebase"]
    }
  ]
};
