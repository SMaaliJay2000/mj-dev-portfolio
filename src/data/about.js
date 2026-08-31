import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

export const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const aboutContent = {
  eyebrow: "About Me",
  heading: {
    text: "Building the future,",
    highlight: "one component at a time.",
  },
  bioParagraphs: [
    "I specialize in building modern, scalable full-stack applications using React, ASP.NET Core, and SQL. From creating responsive and intuitive user interfaces to designing robust APIs and efficient database solutions, I enjoy building applications that deliver reliable performance and a seamless user experience. I also have experience working with Node.js and NoSQL databases, allowing me to adapt to different technologies and project requirements.",
    "When I'm not coding, I enjoy exploring new technologies, strengthening my skills, and staying up to date with the ever-evolving software development landscape. I'm passionate about continuous learning and finding better ways to build efficient, scalable, and user-focused solutions.",
  ],
  missionQuote:
    "My mission is to build digital experiences that are not only functional and reliable, but also intuitive, engaging, and enjoyable to use, creating products that users love and solutions that developers can confidently maintain and scale.",
};

export const getIntroParagraph = (years) =>
  `I'm a passionate software engineer with over ${years} years of experience crafting digital products that make a difference. My journey started with a curiosity for how things work on the web, and it has evolved into hands-on expertise across the full stack from React frontends to ASP.NET Core and Node.js backends.`;
