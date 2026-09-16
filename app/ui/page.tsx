import type { Metadata } from 'next';
import { uiProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';
import BackButton from '@/components/BackButton';
import DoodleDecorations from '@/components/DoodleDecorations';

export const metadata: Metadata = {
  title: 'UI Projects - Saman Tinati',
  description: 'UI design projects including BiasCope, Anglerfish, and Spätify.',
  keywords: uiProjects.seoKeywords,
};

export default function UiPage() {
  return (
    <section className="project-page">
      <BackButton />
      <DoodleDecorations />
      <div className="container">
        <PageHeader
          title={uiProjects.title}
          subtitle={uiProjects.subtitle}
          icon={uiProjects.icon}
          gradient={uiProjects.gradient}
        />
        <div className="projects-grid">
          {uiProjects.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
