import type { Metadata } from 'next';
import { graphicDesignProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';
import BackButton from '@/components/BackButton';
import DoodleDecorations from '@/components/DoodleDecorations';

export const metadata: Metadata = {
  title: 'Graphic Design Projects - Saman Tinati',
  description: 'Graphic design work spanning illustration, identity, apparel, maps, game assets, and pixel art.',
  keywords: graphicDesignProjects.seoKeywords,
};

export default function GraphicDesignPage() {
  return (
    <section className="project-page">
      <BackButton />
      <DoodleDecorations />
      <div className="container">
        <PageHeader
          title={graphicDesignProjects.title}
          subtitle={graphicDesignProjects.subtitle}
          icon={graphicDesignProjects.icon}
          gradient={graphicDesignProjects.gradient}
        />
        <div className="projects-grid">
          {graphicDesignProjects.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
