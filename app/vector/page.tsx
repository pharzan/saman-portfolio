import type { Metadata } from 'next';
import { vectorProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: `Vector Projects - Saman Tinati`,
  description: 'Vector design projects created in Adobe Illustrator, including mobile game designs, logos, and NFT art',
  keywords: vectorProjects.seoKeywords,
};

export default function VectorPage() {
  return (
    <section className="project-page">
      <div className="container">
        <PageHeader
          title={vectorProjects.title}
          subtitle={vectorProjects.subtitle}
          icon={vectorProjects.icon}
          gradient={vectorProjects.gradient}
        />

        <div className="projects-grid">
          {vectorProjects.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
