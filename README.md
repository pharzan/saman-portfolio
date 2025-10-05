# Saman Tinati - Portfolio Website

A modern, SEO-optimized portfolio website built with Next.js, TypeScript, and static site generation.

## Features

- ✅ **TypeScript**: Fully typed codebase for better developer experience
- ✅ **Static Site Generation**: Pre-rendered pages for optimal performance
- ✅ **SEO Optimized**: Meta tags, keywords, and structured data for search engines
- ✅ **Responsive Design**: Mobile-first approach with responsive layouts
- ✅ **Type-Safe Data**: Structured content with TypeScript interfaces
- ✅ **Component-Based**: Reusable React components

## Project Structure

```
portfolio-next/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout with metadata
│   ├── globals.css        # Global styles
│   ├── figma/            # Figma projects page
│   ├── vector/           # Vector projects page
│   ├── pixel/            # Pixel projects page
│   └── contact/          # Contact page
├── components/            # Reusable React components
│   ├── Navigation.tsx    # Site navigation
│   ├── PageHeader.tsx    # Project page headers
│   └── ProjectCard.tsx   # Project card component
├── data/                  # Portfolio content data
│   └── portfolio.ts      # All projects and site metadata
├── types/                 # TypeScript type definitions
│   └── portfolio.ts      # Portfolio data types
└── next.config.ts        # Next.js configuration
```

## Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Building for Production

Build the static site:

```bash
npm run build
```

This generates a static export in the `out/` directory that can be deployed to any static hosting service.

## Deployment

The built site (in `out/` directory) can be deployed to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `out/` folder
- **GitHub Pages**: Copy `out/` contents to your gh-pages branch
- **AWS S3**: Upload `out/` directory to your S3 bucket
- **Any static host**: Upload the `out/` directory

## Adding Content

### Adding a New Project

Edit `data/portfolio.ts` and add a new project object to the appropriate category:

```typescript
{
  id: 'unique-id',
  title: 'Project Name',
  description: ['Paragraph 1', 'Paragraph 2'],
  images: [
    { placeholder: 'Image Description', alt: 'Alt text' }
  ]
}
```

### Adding Images

Replace the placeholder text with actual images by adding a `src` property:

```typescript
images: [
  {
    src: '/images/project-name.jpg',
    alt: 'Project screenshot',
    placeholder: 'Project Name'
  }
]
```

Place images in the `public/images/` directory.

### Updating SEO Keywords

Edit the `seoKeywords` array in each project category in `data/portfolio.ts`.

### Updating Contact Information

Edit the `siteMetadata.social` object in `data/portfolio.ts`:

```typescript
social: {
  email: 'your@email.com',
  linkedin: 'https://linkedin.com/in/username',
  behance: 'https://behance.net/username',
  instagram: 'https://instagram.com/username',
}
```

## Technologies

- **Next.js 15**: React framework with App Router
- **React 19**: UI library
- **TypeScript 5**: Type safety
- **CSS3**: Modern styling with animations

## License

ISC
