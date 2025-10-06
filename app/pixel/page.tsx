import type { Metadata } from 'next';
import { pixelProjects } from '@/data/portfolio';
import PageHeader from '@/components/PageHeader';
import ProjectCard from '@/components/ProjectCard';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: `Pixel Projects - Saman Tinati`,
  description: 'Pixel art and illustration projects created in Adobe Photoshop, including maps, t-shirts, and book illustrations',
  keywords: pixelProjects.seoKeywords,
};

export default function PixelPage() {
  return (
    <section className="project-page">
      <BackButton />
      {/* Doodle decorations - matching front page */}
      <svg className="doodle-star doodle-star-1" width="120" height="120" viewBox="0 0 60 60">
        <path d="M30 5 L35 20 L50 20 L38 30 L43 45 L30 35 L17 45 L22 30 L10 20 L25 20 Z"
              fill="#ffd93d" stroke="#2d2d2d" strokeWidth="4"/>
      </svg>
      <svg className="doodle-star doodle-star-2" width="100" height="100" viewBox="0 0 60 60">
        <path d="M30 5 L35 20 L50 20 L38 30 L43 45 L30 35 L17 45 L22 30 L10 20 L25 20 Z"
              fill="#ff6b9d" stroke="#2d2d2d" strokeWidth="4"/>
      </svg>
      <div className="doodle-squiggle doodle-squiggle-1">～～～～</div>
      <div className="doodle-squiggle doodle-squiggle-2">～～～～</div>

      {/* Light green accents - doodly style */}
      <svg className="doodle-triangle doodle-triangle-1" width="70" height="70" viewBox="0 0 70 70">
        <path d="M35 12 L60 55 L10 55 Z" fill="#a8e6a1" stroke="#2d2d2d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <svg className="doodle-spiral doodle-spiral-1" width="80" height="80" viewBox="0 0 80 80">
        <path d="M40 40 Q 45 35, 50 35 T 58 40 T 60 50 T 55 60 T 45 62 T 30 58 T 22 48 T 25 35 T 35 25 T 50 25"
              fill="none" stroke="#a8e6a1" strokeWidth="5" strokeLinecap="round"/>
      </svg>
      <svg className="doodle-triangle doodle-triangle-2" width="60" height="60" viewBox="0 0 70 70">
        <path d="M35 12 L60 55 L10 55 Z" fill="#a8e6a1" stroke="#2d2d2d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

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
