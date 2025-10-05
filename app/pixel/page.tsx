import type { Metadata } from 'next';
import { pixelProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: `Pixel Projects - Saman Tinati`,
  description: 'Pixel art and illustration projects created in Adobe Photoshop, including maps, t-shirts, and book illustrations',
  keywords: pixelProjects.seoKeywords,
};

export default function PixelPage() {
  return (
    <section className="project-page">
      <div className="container">
        <PageHeader
          title={pixelProjects.title}
          subtitle={pixelProjects.subtitle}
          icon={pixelProjects.icon}
          gradient={pixelProjects.gradient}
        />

        <div className="projects-grid">
          {pixelProjects.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
