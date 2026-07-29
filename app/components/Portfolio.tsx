"use client";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/types/project";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { TechStack } from "./sections/TechStack";
import { Projects } from "./sections/Projects";
import { Education } from "./sections/Education";
import { GithubSection } from "./sections/Github";
import { Contact } from "./sections/Contact";
import { ProjectModal } from "./project/ProjectModal";

export default function Portfolio() { const [selectedProject, setSelectedProject] = useState<Project | null>(null); const activeSection = useActiveSection(); return <><Header activeSection={activeSection}/><main><Hero/><About/><TechStack/><Projects onProjectOpen={setSelectedProject}/><Education/><GithubSection/><Contact/></main><Footer/><AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)}/>}</AnimatePresence></>; }
