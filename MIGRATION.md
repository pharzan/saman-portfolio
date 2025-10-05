# Migration Guide: HTML/CSS to Next.js TypeScript

This document explains the conversion from the original static HTML/CSS portfolio to the new Next.js TypeScript version.

## Key Changes

### 1. Technology Stack

**Before:**
- Static HTML files (index.html, page2.html, page3.html, page4.html)
- Single CSS file (styles.css)
- No build process

**After:**
- Next.js 15 with App Router
- TypeScript for type safety
- React components
- Static site generation
- SEO optimization

### 2. File Structure Mapping

| Original | New Location | Notes |
|----------|--------------|-------|
| `index.html` | `app/page.tsx` | Home page with hero section |
| `page2.html` | `app/figma/page.tsx` | Figma projects |
| `page3.html` | `app/vector/page.tsx` | Vector projects |
| `page4.html` | `app/pixel/page.tsx` | Pixel projects |
| `page5.html` (missing) | `app/contact/page.tsx` | **NEW** Contact page |
| `styles.css` | `app/globals.css` | Global styles |
| N/A | `data/portfolio.ts` | **NEW** Typed content data |
| N/A | `types/portfolio.ts` | **NEW** TypeScript types |

### 3. Content Management

**Before:** Content was hardcoded in HTML files

**After:** Content is centralized in `data/portfolio.ts` with TypeScript types:

```typescript
// All content is now in structured, typed data
export const figmaProjects: ProjectCategory = {
  id: 'figma',
  title: 'FIGMA',
  projects: [...]
}
```

Benefits:
- Single source of truth for content
- Type safety prevents errors
- Easy to add/edit projects
- Reusable across components

### 4. Component Architecture

The site now uses reusable React components:

**Components:**
- `Navigation`: Site-wide navigation (replaces nav in every HTML file)
- `PageHeader`: Project page headers with icons (replaces manual header markup)
- `ProjectCard`: Individual project display (replaces manual card markup)

**Benefits:**
- No code duplication
- Consistent styling
- Easy to update globally

### 5. SEO Improvements

Each page now has dedicated SEO metadata:

```typescript
export const metadata: Metadata = {
  title: 'Figma Projects - Saman Tinati',
  description: '...',
  keywords: ['figma', 'ui-ux', ...],
}
```

**Features:**
- Page-specific titles and descriptions
- Keywords for search engines
- Open Graph metadata
- Semantic HTML

### 6. Routing

**Before:** Manual links to HTML files
```html
<a href="page2.html">Figma Projects</a>
```

**After:** Next.js routing with automatic optimization
```tsx
<Link href="/figma">Figma Projects</Link>
```

Benefits:
- Client-side navigation (faster)
- Prefetching for instant page loads
- Clean URLs (no .html extension)

### 7. Development Workflow

**Before:**
- Edit HTML/CSS files directly
- Open in browser to test
- No build step

**After:**
```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Output: static files in /out directory
```

### 8. Styling Approach

The original CSS has been preserved in `app/globals.css` with minimal changes. The same class names and styles are used, ensuring visual consistency.

### 9. Adding New Projects

**Before:**
1. Edit HTML file (page2.html, etc.)
2. Copy/paste project card markup
3. Update content manually

**After:**
1. Edit `data/portfolio.ts`
2. Add project object to array
3. Automatic rendering via React

Example:
```typescript
projects: [
  {
    id: 'new-project',
    title: 'New Project',
    description: ['Description here'],
    images: [{ placeholder: 'Image', alt: 'Alt text' }]
  }
]
```

### 10. Image Handling

**Current:** Placeholders with descriptive text

**To add real images:**
1. Place images in `public/images/`
2. Update data with `src` property:

```typescript
images: [
  {
    src: '/images/project-name.jpg',
    alt: 'Project screenshot',
    placeholder: 'Project Name'
  }
]
```

## Migration Benefits

1. **Type Safety**: TypeScript prevents errors at compile time
2. **Better SEO**: Dedicated metadata for each page
3. **Performance**: Static generation for fast load times
4. **Maintainability**: Single source of truth for content
5. **Scalability**: Easy to add new projects and pages
6. **Modern Stack**: Uses current best practices
7. **Developer Experience**: Hot reload, type checking, better tooling

## Deployment

The static build output (in `/out`) can be deployed anywhere:

- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Future Enhancements

Possible additions:
- Image optimization with Next.js Image component
- Animations and transitions
- Blog/articles section
- Project filtering/search
- Analytics integration
- Form handling for contact page
- CMS integration (Contentful, Sanity, etc.)
