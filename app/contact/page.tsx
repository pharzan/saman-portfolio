import type { Metadata } from 'next';
import { siteMetadata } from '@/data/portfolio';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: `Contact - Saman Tinati`,
  description: `Get in touch with ${siteMetadata.author} for UI/UX design and graphic design projects`,
  keywords: [...siteMetadata.keywords, 'contact', 'hire designer', 'get in touch'],
};

export default function ContactPage() {
  return (
    <section className="contact-page">
      <BackButton />
      <div className="contact-container">
        <h1>CONTACT</h1>
        <h2>GET IN TOUCH</h2>

        <div className="contact-info">
          {siteMetadata.social.email && (
            <div className="contact-item">
              <h3>Email</h3>
              <p>
                <a href={`mailto:${siteMetadata.social.email}`}>
                  {siteMetadata.social.email}
                </a>
              </p>
            </div>
          )}

          {siteMetadata.social.linkedin && (
            <div className="contact-item">
              <h3>LinkedIn</h3>
              <p>
                <a href={siteMetadata.social.linkedin} target="_blank" rel="noopener noreferrer">
                  View Profile
                </a>
              </p>
            </div>
          )}

          {siteMetadata.social.behance && (
            <div className="contact-item">
              <h3>Behance</h3>
              <p>
                <a href={siteMetadata.social.behance} target="_blank" rel="noopener noreferrer">
                  View Portfolio
                </a>
              </p>
            </div>
          )}

          {siteMetadata.social.instagram && (
            <div className="contact-item">
              <h3>Instagram</h3>
              <p>
                <a href={siteMetadata.social.instagram} target="_blank" rel="noopener noreferrer">
                  Follow Me
                </a>
              </p>
            </div>
          )}
        </div>

        <div className="social-links">
          {siteMetadata.social.email && (
            <a href={`mailto:${siteMetadata.social.email}`} className="social-link" aria-label="Email">
              ✉
            </a>
          )}
          {siteMetadata.social.linkedin && (
            <a href={siteMetadata.social.linkedin} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              in
            </a>
          )}
          {siteMetadata.social.behance && (
            <a href={siteMetadata.social.behance} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Behance">
              Be
            </a>
          )}
          {siteMetadata.social.instagram && (
            <a href={siteMetadata.social.instagram} className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              IG
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
