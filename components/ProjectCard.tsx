'use client';

import { Project } from '@/types/portfolio';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="project-card">
      <div className="project-images">
        {project.images.map((image, index) => (
          <div key={index} className="project-image-container">
            {image.src ? (
              <div className="project-image-display">
                <img src={image.src} alt={image.alt} />
              </div>
            ) : (
              <div className="project-image">[{image.placeholder}]</div>
            )}
          </div>
        ))}
      </div>
      <div className="project-info">
        <h3>{project.title}</h3>
        <div className={`project-description ${isExpanded ? 'expanded' : 'collapsed'}`}>
          {project.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <button
          className="toggle-description-btn"
          onClick={toggleDescription}
        >
          {isExpanded ? 'Read Less' : 'Read More'}
        </button>
      </div>
    </div>
  );
}
