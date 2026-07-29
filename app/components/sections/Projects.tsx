import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { SectionHead } from "@/app/components/shared/SectionHead";
import { ProjectCard } from "@/app/components/project/ProjectCard";
interface ProjectsProps { onProjectOpen: (project: Project) => void; }
export function Projects({ onProjectOpen }: ProjectsProps) { return <section id="projects" data-name="Projects" className="section"><SectionHead number="03 — Selected work" title="Projects built as case studies." detail="Each project starts with an engineering problem and follows through to the architectural choices that make the solution credible."/><div className="space-y-5">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} onOpen={onProjectOpen}/>)}</div></section>; }
