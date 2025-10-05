import { Project } from '@/types/portfolio';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-card">
      <div className="project-info">
        <h3>{project.title}</h3>
        {project.description.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="project-images">
        {project.images.map((image, index) => (
          <div key={index} className="project-image">
            {image.src ? (
              <img src={image.src} alt={image.alt} />
            ) : (
              `[${image.placeholder}]`
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
