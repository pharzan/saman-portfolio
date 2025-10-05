# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static portfolio website for Saman Tinati (UI/UX Developer and Graphic Designer) built with Next.js 15, TypeScript, and configured for static site generation. The site showcases design work across three categories: Figma projects, Vector projects, and Pixel projects.

## Commands

### Development
```bash
npm run dev          # Start development server on http://localhost:3000
npm run build        # Build static site (output to /out directory)
npm start            # Start production server (not needed for static export)
```

### Deployment
The `npm run build` command generates a static site in the `/out` directory that can be deployed to any static hosting service (Vercel, Netlify, GitHub Pages, S3, etc.).

## Architecture

### App Router Structure
- **app/page.tsx**: Home page with hero section
- **app/layout.tsx**: Root layout with global metadata and Navigation component
- **app/globals.css**: All styles (migrated from original styles.css)
- **app/[category]/page.tsx**: Project category pages (figma, vector, pixel, contact)

### Data Architecture
All content is centralized in typed data structures:
- **data/portfolio.ts**: Contains all project content, site metadata, and SEO keywords
- **types/portfolio.ts**: TypeScript interfaces for Project, ProjectCategory, SiteMetadata

This separation allows content updates without touching component code. All projects follow the same typed structure.

### Component System
- **components/Navigation.tsx**: Site-wide sticky navigation (used in root layout)
- **components/PageHeader.tsx**: Category page headers with tool icons (Figma, Ai, Ps)
- **components/ProjectCard.tsx**: Reusable project display (title, description, images)

Components consume typed data from `data/portfolio.ts`, ensuring type safety and preventing errors.

### SEO Configuration
- Each page exports `metadata` object with title, description, and keywords
- Root layout (`app/layout.tsx`) provides global metadata
- Category pages use category-specific SEO keywords from `data/portfolio.ts`
- Static generation ensures all metadata is in HTML for search engines

### Static Site Generation
- **next.config.ts**: Configured with `output: 'export'` for static export
- **images.unoptimized: true**: Allows static export (Next.js Image optimization requires server)
- **trailingSlash: true**: Ensures proper routing on static hosts
- All pages are pre-rendered at build time (no server-side rendering)

## Adding Content

### Adding a New Project
Edit `data/portfolio.ts` and add to the appropriate category array:

```typescript
{
  id: 'unique-id',
  title: 'Project Name',
  description: ['Paragraph 1', 'Paragraph 2'],
  images: [
    { placeholder: 'Image Description', alt: 'Alt text for SEO' }
  ]
}
```

The project will automatically appear on the corresponding page.

### Adding Real Images
1. Place images in `public/images/`
2. Update the image object in `data/portfolio.ts`:
```typescript
images: [
  { src: '/images/project.jpg', alt: 'Description', placeholder: 'Fallback' }
]
```

### Updating SEO Keywords
Edit the `seoKeywords` array in the relevant category object in `data/portfolio.ts`. These keywords are used in the page metadata.

### Updating Contact Information
Edit `siteMetadata.social` in `data/portfolio.ts`:
```typescript
social: {
  email: 'contact@example.com',
  linkedin: 'https://linkedin.com/in/username',
  behance: 'https://behance.net/username',
  instagram: 'https://instagram.com/username',
}
```

## Important Notes

- **TypeScript Strict Mode**: Enabled - all code must be properly typed
- **No Server Components Needed**: All components are client-safe (no server-only APIs)
- **CSS Architecture**: Single global stylesheet preserves original design system
- **Image Placeholders**: Currently using styled divs - add real images to `public/images/`
- **Contact Page**: Now fully implemented (was missing in original HTML version)
- **Build Output**: The `/out` directory contains the complete static site ready for deployment

## Styling Conventions

The project uses the original CSS with these key patterns:
- `.hero`: Full-viewport hero section with gradient background
- `.project-page`: Container for project category pages
- `.page-header`: Category header with tool icon and title
- `.projects-grid`: Single-column grid of project cards
- `.project-card`: Two-column grid (info + images) that stacks on mobile
- Responsive breakpoint: 768px (mobile-first approach)

## Migration Notes

This project was migrated from static HTML/CSS. See MIGRATION.md for complete details. The visual design and structure were preserved while adding:
- TypeScript type safety
- Component reusability
- Centralized content management
- SEO optimization
- Modern build tooling
