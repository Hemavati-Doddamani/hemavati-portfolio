const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Project = require("./backend/models/Project");

dotenv.config();

const projects = [
  {
    name: "FixoraX AI",
    description:
      "An AI-driven self-healing system designed to monitor system logs, detect anomalies, identify possible root causes, and automate corrective actions to reduce downtime in modern applications and distributed systems.",
    technologies: [
      "Python",
      "Streamlit",
      "AI/ML",
      "Log Analysis",
      "Anomaly Detection"
    ],
    category: "AI / Machine Learning",
    githubUrl: "",
    demoUrl: "",
    featured: true,
    order: 1
  },

  {
    name: "Customer Segmentation Project",
    description:
      "A data analytics project that analyzes customer information and groups customers into meaningful segments to support better business understanding and data-driven decision making.",
    technologies: [
      "Python",
      "Data Analytics",
      "Data Visualization",
      "Machine Learning"
    ],
    category: "Data Analytics",
    githubUrl:
      "https://github.com/Hemavati-Doddamani/customer-segmentation-project",
    demoUrl:
      "https://hemavati-doddamani.github.io/customer-segmentation-project/",
    featured: true,
    order: 2
  },

  {
    name: "Sales & Revenue Analysis Dashboard",
    description:
      "An analytics dashboard created to analyze sales and revenue data and present useful insights through clear visualizations for better business decision making.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Data Analytics",
      "Data Visualization"
    ],
    category: "Data Analytics",
    githubUrl:
      "https://github.com/Hemavati-Doddamani/sales-revenue-analysis-dashboard",
    demoUrl: "",
    featured: true,
    order: 3
  },

  {
    name: "Amazon Mini Clone",
    description:
      "A responsive e-commerce website inspired by Amazon, created to practice frontend development, page layouts, product displays, navigation, and interactive web elements.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    category: "Web Development",
    githubUrl: "",
    demoUrl: "",
    featured: false,
    order: 4
  },

  {
    name: "Staff Leave Management System",
    description:
      "A Java-based application designed to manage staff leave requests and simplify leave-related operations through a structured digital system.",
    technologies: [
      "Java",
      "Object-Oriented Programming",
      "Database"
    ],
    category: "Java Development",
    githubUrl: "",
    demoUrl: "",
    featured: false,
    order: 5
  },

  {
    name: "Tech-Fest Event Management System",
    description:
      "A Java-based event management application designed to organize technical fest activities and simplify participant and event management.",
    technologies: [
      "Java",
      "Object-Oriented Programming",
      "Database"
    ],
    category: "Java Development",
    githubUrl: "",
    demoUrl: "",
    featured: false,
    order: 6
  }
];

const seedProjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Project.deleteMany({});

    await Project.insertMany(projects);

    console.log("All projects added successfully!");

    await mongoose.connection.close();

    console.log("MongoDB connection closed");
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed projects:", error.message);
    process.exit(1);
  }
};

seedProjects();