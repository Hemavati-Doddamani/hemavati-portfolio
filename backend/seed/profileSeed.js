const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Profile = require("../models/Profile");

dotenv.config();

const profileData = {
  name: "Doddamani Hemavati Raviraj",

  title: "Full-Stack Developer | Java & Python Developer",

  bio: "I am a 5th-semester Information Science and Engineering student with a strong interest in full-stack development. I am enthusiastic about learning new technologies and building practical applications. I am developing my skills in Java, Python, JavaScript, and web development while exploring backend development, databases, REST APIs, AI, and Business Analytics. My goal is to grow into a capable full-stack developer and build a career where I can combine technology, data, and problem-solving to work on real-world challenges.",

  email: "doddamanihemavati@gmail.com",

  phone: "8766540680",

  linkedin: "https://www.linkedin.com/in/hemavati-doddamani-8b7759365/",

  github: "https://github.com/Hemavati-Doddamani",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python",
    "C",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git",
    "GitHub",
    "Postman"
  ],

  interests: [
    "Full-Stack Development",
    "Artificial Intelligence",
    "Business Analytics",
    "Data Analytics"
  ],

  education: {
    degree: "B.E. in Information Science and Engineering",
    college: "Canara Engineering College",
    university: "Visvesvaraya Technological University (VTU)",
    graduationYear: "2028"
  }
};

const seedProfile = async () => {
  try {
    await connectDB();

    await Profile.deleteMany({});

    const profile = await Profile.create(profileData);

    console.log("Profile added successfully!");
    console.log(profile);

    process.exit(0);
  } catch (error) {
    console.error("Profile seeding failed:", error.message);
    process.exit(1);
  }
};

seedProfile();