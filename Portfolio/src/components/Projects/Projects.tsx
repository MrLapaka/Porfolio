import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import { motion } from "motion/react";

const Projects = () => {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="scroll-mt-24 py-10 sm:py-14"
    >
      <div className="mb-7">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Мои проекты
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Приложения, которые я разрабатываю и совершенствую.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
