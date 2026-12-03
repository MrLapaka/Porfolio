import { CodeXml, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { Project } from "../../data/projects";
import { motion } from "motion/react";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.04] bg-[#151d2b] p-4 transition-all duration-300 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-950/20"
    >
      <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-xl bg-[#0d1523]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#172b48] to-[#0d1523]">
            <CodeXml size={48} className="text-blue-500" />
            <span className="text-xl font-bold tracking-wide text-white/80">
              {project.title}
            </span>
          </div>
        )}

        {project.status === "development" && (
          <span className="absolute right-3 top-3 rounded-full border border-amber-400/30 bg-[#171d29]/90 px-3 py-1 text-xs font-medium text-amber-300 backdrop-blur">
            В разработке
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold text-white">{project.title}</h3>

      <p className="mt-2 min-h-[72px] text-sm leading-relaxed text-slate-400">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full bg-[#202b3d] px-3 py-1.5 text-xs font-medium text-slate-300"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-blue-500 hover:bg-blue-500/10"
          >
            <SiGithub size={17} />
            GitHub
          </a>
        )}

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <ExternalLink size={16} />
            Демо
          </a>
        )}

        {!project.githubUrl && !project.demoUrl && (
          <span className="text-xs text-slate-500">Ссылки добавим позже</span>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
