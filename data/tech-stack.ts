import type { LucideIcon } from "lucide-react";
import { Bot, Code2, Database, Server, Terminal } from "lucide-react";

export interface TechStackCategory { title: string; items: string[]; Icon: LucideIcon; }
export const techStack: TechStackCategory[] = [
  { title: "Languages", items: ["Python", "C#", "Java", "SQL"], Icon: Code2 },
  { title: "Backend", items: ["FastAPI", "ASP.NET Core · learning", "REST APIs", "SQLAlchemy"], Icon: Server },
  { title: "AI / LLM", items: ["LangChain", "LlamaIndex", "RAG", "Hugging Face", "Embeddings", "Prompt Engineering", "Vector Search"], Icon: Bot },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "ChromaDB", "Qdrant"], Icon: Database },
  { title: "DevOps & Tools", items: ["Docker", "Git", "GitHub", "Alembic", "Pytest", "Postman"], Icon: Terminal },
];
