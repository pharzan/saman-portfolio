import type { Metadata } from 'next';
import { siteMetadata } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `${siteMetadata.title} | Home`,
  description: siteMetadata.description,
  keywords: [...siteMetadata.keywords, 'home', 'portfolio homepage'],
};

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Circular Navigation */}
      <div className="circular-nav">
        <a href="/figma" className="nav-circle nav-circle-top" title="Figma Projects">
          <div className="circle-icon">
            <svg width="40" height="40" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5L0 47.5V57L19 38L38 57V47.5L19 28.5Z" fill="currentColor"/>
              <circle cx="9.5" cy="9.5" r="9.5" fill="currentColor"/>
              <circle cx="28.5" cy="9.5" r="9.5" fill="currentColor"/>
            </svg>
          </div>
          <span className="circle-label">Figma</span>
        </a>

        <a href="/vector" className="nav-circle nav-circle-left" title="Vector Projects">
          <div className="circle-icon">Ai</div>
          <span className="circle-label">Vector</span>
        </a>

        <a href="/pixel" className="nav-circle nav-circle-right" title="Pixel Projects">
          <div className="circle-icon">Ps</div>
          <span className="circle-label">Pixel</span>
        </a>

        <a href="/contact" className="nav-circle nav-circle-bottom" title="Contact">
          <div className="circle-icon">✉</div>
          <span className="circle-label">Contact</span>
        </a>
      </div>

      <div className="hero-content">
        <div className="hero-subtitle">WELCOME TO</div>
        <h1 className="hero-title">
          <span className="title-line">SAMAN</span>
          <span className="title-line">TINATI</span>
        </h1>
        <div className="hero-divider"></div>
        <div className="hero-roles">
          <span className="role">UI/UX DEVELOPER</span>
          <span className="role-separator">•</span>
          <span className="role">GRAPHIC DESIGNER</span>
        </div>
        <div className="hero-description">
          Creating digital experiences through innovative design
        </div>
      </div>
    </section>
  );
}
