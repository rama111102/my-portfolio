import {
  SiPython,
  SiC,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiFlask,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { FaDatabase } from "react-icons/fa";

export const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB", level: 90 },
      { name: "C", icon: SiC, color: "#A8B9CC", level: 75 },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 85 },
      { name: "SQL", icon: FaDatabase, color: "#4479A1", level: 80 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26", level: 90 },
      { name: "CSS", icon: SiCss, color: "#1572B6", level: 85 },
      { name: "React", icon: SiReact, color: "#61DAFB", level: 85 },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", level: 88 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Flask", icon: SiFlask, color: "#FFFFFF", level: 80 },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: 70 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032", level: 85 },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF", level: 90 },
      { name: "VS Code", icon: VscCode, color: "#007ACC", level: 95 },
      { name: "Figma", icon: SiFigma, color: "#F24E1E", level: 70 },
    ],
  },
];
