export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status?: "development";
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "wms",
    title: "WMS",
    description:
      "Система управления складом: учёт товаров, поиск по SKU и штрихкодам, фильтрация и статистика.",
    technologies: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    status: "development",
    githubUrl: "https://github.com/MrLapaka/WMS",
    image: "/wms.png",
  },
  {
    id: "tapki",
    title: "Tapki",
    description:
      "Интернет-магазин обуви: каталог, фильтры, карточки товаров, корзина и оформление заказа.",
    technologies: ["Next.js", "React", "Redux Toolkit", "Tailwind CSS"],
    githubUrl: "https://github.com/MrLapaka/mainProject",
    image: "/tapki.png",
  },
  {
    id: "dodo",
    title: "DODO-practice",
    description:
      "Учебный проект доставки пиццы: каталог, корзина и оформление заказа. Реализовано взаимодействие React-приложения с Express API и серверная проверка доступности товаров.",
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "React Router",
      "CSS Modules",
      "Node.js",
      "Express",
    ],
    githubUrl: "https://github.com/MrLapaka/DODO-practice",
    image: "/dodo.png",
  },
];
