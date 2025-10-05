import type { Metadata } from 'next';
import { figmaProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: `Figma Projects - Saman Tinati`,
  description: 'UI/UX design projects created in Figma, including BiasCope and Anglerfish navigation concepts',
  keywords: figmaProjects.seoKeywords,
};

export default function FigmaPage() {
  return (
    <section className="project-page">
      <div className="container">
        <PageHeader
          title={figmaProjects.title}
          subtitle={figmaProjects.subtitle}
          icon={figmaProjects.icon}
          gradient={figmaProjects.gradient}
        />

        <div className="projects-grid">
          {figmaProjects.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
