import type { IconType } from "react-icons";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiRedux,
  SiGit,
  SiTailwindcss,
} from "react-icons/si";

export type Skill = {
  name: string;
  icon: IconType;
  color: string;
};

export const skills: Skill[] = [
  {
    name: "HTML5",
    icon: SiHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: SiCss,
    color: "#1572B6",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Redux Toolkit",
    icon: SiRedux,
    color: "#764ABC",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
  },
];
