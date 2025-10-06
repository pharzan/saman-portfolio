import type { Metadata } from "next";
import { siteMetadata } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${siteMetadata.title} | Home`,
  description: siteMetadata.description,
  keywords: [...siteMetadata.keywords, "home", "portfolio homepage"],
};

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>

        {/* Doodle decorations */}
        <svg
          className="doodle-star doodle-star-1"
          width="120"
          height="120"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 5 L35 20 L50 20 L38 30 L43 45 L30 35 L17 45 L22 30 L10 20 L25 20 Z"
            fill="#ffd93d"
            stroke="#2d2d2d"
            strokeWidth="4"
          />
        </svg>
        <svg
          className="doodle-star doodle-star-2"
          width="100"
          height="100"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 5 L35 20 L50 20 L38 30 L43 45 L30 35 L17 45 L22 30 L10 20 L25 20 Z"
            fill="#ff6b9d"
            stroke="#2d2d2d"
            strokeWidth="4"
          />
        </svg>
        <div className="doodle-squiggle doodle-squiggle-1">～～～～</div>
        <div className="doodle-squiggle doodle-squiggle-2">～～～～</div>

        {/* Light green accents - doodly style */}
        <svg
          className="doodle-triangle doodle-triangle-1"
          width="70"
          height="70"
          viewBox="0 0 70 70"
        >
          <path
            d="M35 12 L60 55 L10 55 Z"
            fill="#a8e6a1"
            stroke="#2d2d2d"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="doodle-spiral doodle-spiral-1"
          width="80"
          height="80"
          viewBox="0 0 80 80"
        >
          <path
            d="M40 40 Q 45 35, 50 35 T 58 40 T 60 50 T 55 60 T 45 62 T 30 58 T 22 48 T 25 35 T 35 25 T 50 25"
            fill="none"
            stroke="#a8e6a1"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <svg
          className="doodle-triangle doodle-triangle-2"
          width="60"
          height="60"
          viewBox="0 0 70 70"
        >
          <path
            d="M35 12 L60 55 L10 55 Z"
            fill="#a8e6a1"
            stroke="#2d2d2d"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Self Portrait */}
      <div className="self-portrait">
        <img src="/self_portrait.png" alt="Saman Tinati Portrait" />
      </div>

      {/* Circular Navigation */}
      <div className="circular-nav">
        <a
          href="/figma"
          className="nav-circle nav-circle-top"
          title="Figma Projects"
        >
          <div className="circle-icon">
            <svg width="40" height="40" viewBox="0 0 38 57" fill="none">
              <path
                d="M19 28.5L0 47.5V57L19 38L38 57V47.5L19 28.5Z"
                fill="currentColor"
              />
              <circle cx="9.5" cy="9.5" r="9.5" fill="currentColor" />
              <circle cx="28.5" cy="9.5" r="9.5" fill="currentColor" />
            </svg>
          </div>
          <span className="circle-label">Figma</span>
        </a>

        <a
          href="/vector"
          className="nav-circle nav-circle-left"
          title="Vector Projects"
        >
          <div className="circle-icon">Ai</div>
          <span className="circle-label">Vector</span>
        </a>

        <a
          href="/pixel"
          className="nav-circle nav-circle-right"
          title="Pixel Projects"
        >
          <div className="circle-icon">Ps</div>
          <span className="circle-label">Pixel</span>
        </a>

        <a
          href="/movies"
          className="nav-circle nav-circle-center"
          title="Movies"
        >
          <div className="circle-icon">🎬</div>
          <span className="circle-label">Movies</span>
        </a>

        <a
          href="/contact"
          className="nav-circle nav-circle-bottom"
          title="Contact"
        >
          <div className="circle-icon">✉</div>
          <span className="circle-label">Contact</span>
        </a>
      </div>

      <div className="hero-content">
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
        <div className="hero-stats">50+ Clients with 4+ years experience</div>
        <div className="location-text">Based in Berlin, Germany</div>
        <div className="hero-buttons">
          <a
            href="https://www.upwork.com/freelancers/~013f0031613ba80bd1"
            target="_blank"
            rel="noopener noreferrer"
            className="upwork-link"
          >
            Client testimonies
          </a>
          <a
            href="https://www.linkedin.com/in/samantinati/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-link"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}
