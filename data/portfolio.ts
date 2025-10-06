import { ProjectCategory, SiteMetadata } from '@/types/portfolio';

export const siteMetadata: SiteMetadata = {
  title: 'Saman Tinati - Portfolio',
  description: 'UI/UX Developer and Graphic Designer portfolio showcasing Figma, Vector, and Pixel art projects, Freelance, upwork designer',
  author: 'Saman Tinati',
  url: 'https://samantinati.com',
  keywords: [
    'UI/UX Designer',
    'Graphic Designer',
    'Figma',
    'Adobe Illustrator',
    'Adobe Photoshop',
    'Portfolio',
    'Web Design',
    'Mobile Design',
    'Speculative Design',
    'Visual Design',
    'Freelancer',
    'upwork'
  ],
  social: {
    email: 'saman.trojan@gmail.com',
  },
};

export const figmaProjects: ProjectCategory = {
  id: 'figma',
  title: 'FIGMA',
  subtitle: 'PROJECTS',
  icon: {
    type: 'svg',
    content: `<svg width="80" height="80" viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5L0 47.5V57L19 38L38 57V47.5L19 28.5Z" fill="#1ABCFE"/>
      <path d="M19 19L0 38V47.5L19 28.5L38 47.5V38L19 19Z" fill="#0ACF83"/>
      <path d="M19 0L0 19V28.5L19 9.5L38 28.5V19L19 0Z" fill="#FF7262"/>
      <circle cx="28.5" cy="9.5" r="9.5" fill="#F24E1E"/>
      <circle cx="9.5" cy="9.5" r="9.5" fill="#FF7262"/>
      <circle cx="9.5" cy="28.5" r="9.5" fill="#1ABCFE"/>
      <circle cx="9.5" cy="47.5" r="9.5" fill="#0ACF83"/>
      <circle cx="28.5" cy="28.5" r="9.5" fill="#A259FF"/>
    </svg>`,
  },
  gradient: 'linear-gradient(135deg, #1E1E1E 0%, #2C2C2C 100%)',
  seoKeywords: [
    'Figma design',
    'UI/UX design',
    'speculative design',
    'BiasCope',
    'Anglerfish navigation',
    'digital bias visualization',
    'navigation app design',
  ],
  projects: [
    {
      id: 'biascope',
      title: 'BiasCope',
      description: [
        'Biascope is a speculative design project that visualizes your digital bias through a personalized avatar. Operating like a VPN in the background, it tracks your content consumption—particularly on social media—and uses AI image generation to create a visual representation of your ideological leanings.',
        'The system also generates a dynamic heatmap based on your likes, comments, and interactions, offering insight into your digital footprint.',
        'One of Biascope\'s most compelling features is its reverse function: you can start by creating an avatar—defining your ideal or projected identity—and Biascope curates your feed accordingly, filtering content that aligns with that persona.',
        'Although rooted in political discourse, Biascope is not limited to politics; it can be applied to any domain where personal bias shapes digital behavior—be it sports, animals, or philosophy.',
      ],
      images: [
        { src: '/biascope.png', placeholder: 'BiasCope Avatar Interface', alt: 'BiasCope personalized avatar interface' },
      ],
    },
    {
      id: 'anglerfish',
      title: 'Anglerfish',
      description: [
        'Anglerfish is a navigation concept designed for underlit cities like Berlin. It guides you along the brightest route home, using real-time data to avoid poorly illuminated areas. Users can also choose alternative paths—like the safest, darkest, or most entertaining—depending on their needs and mood.',
      ],
      images: [
        { src: '/anglerfish.png', placeholder: 'Anglerfish Map Interface', alt: 'Anglerfish navigation map interface' },
      ],
    },
    {
      id: 'spetify',
      title: 'Spätify',
      description: [
        'A ranking based guide for Spatis in Berlin, similar to the Michelin guide which is well known in the culinary industry. In the Spätify app, Spatis will be ranked based on a structured system. Spatis can promote their buisnesses and users can easily find a spati according to the criteria they are seeking.',
      ],
      images: [
        { src: '/spatify.jpg', placeholder: 'BiasCope Avatar Interface', alt: 'BiasCope personalized avatar interface' },
      ],
    },
  ],
};

export const vectorProjects: ProjectCategory = {
  id: 'vector',
  title: 'VECTOR',
  subtitle: 'PROJECTS',
  icon: {
    type: 'text',
    content: 'Ai',
  },
  gradient: 'linear-gradient(135deg, #330000 0%, #FF9A00 100%)',
  seoKeywords: [
    'vector design',
    'Adobe Illustrator',
    'logo design',
    'coat of arms',
    'mobile game design',
    'crypto logo',
    'NFT art',
    'pixel art',
  ],
  projects: [
    {
      id: 'mobile-game',
      title: 'Design for mobile game',
      description: [
        '2D designs of coat of arms for factions in a mobile game along with weapons and other components of the game.',
      ],
      images: [
        { placeholder: 'Coat of Arms Design', alt: 'Mobile game coat of arms designs', src: '/coatofarms.png' },
      ],
    },
    {
      id: 'crypto-logo',
      title: 'Logo design for crypto website',
      description: [
        'Logo design, along with alterations for special events and holidays. The ape mascot was used as a mascot for the website and was used across all digital platforms. A silverback version was also developed as a secondary and complimentary mascot.',
      ],
      images: [
        { placeholder: 'Ape Mascot Logo', alt: 'Crypto website ape mascot logo', src: '/crypto.png' },
      ],
    },
    {
      id: 'pixel-rug-nft',
      title: 'Pixel rug NFT project',
      description: [
        'A series of 1000 rugs in the style of Pixel art, drawn one by one. The client turned the raw files into NFTs which are currently available on the blockchain.',
      ],
      images: [
        { placeholder: 'Pixel Rug Collection Preview', alt: 'Pixel rug NFT collection', src: '/pixelrug.png' },
      ],
    },
  ],
};

export const pixelProjects: ProjectCategory = {
  id: 'pixel',
  title: 'PIXEL',
  subtitle: 'PROJECTS',
  icon: {
    type: 'text',
    content: 'Ps',
  },
  gradient: 'linear-gradient(135deg, #001d3d 0%, #0077b6 100%)',
  seoKeywords: [
    'pixel art',
    'Adobe Photoshop',
    'illustration',
    'vintage map design',
    't-shirt design',
    'book illustration',
    'digital illustration',
  ],
  projects: [
    {
      id: 'married-life',
      title: 'Married life with Seemore and Dolles',
      description: [
        'A humorous dating book which was printed and published in New York. I would illustrate entire scenarios and concepts based on a list of words that the client wanted illustrations. The main characters were Seemore (the more stable and "right idea" boyfriend) and Dolles who is the counter example. Along with the merchandise design and the book illustrations. This project took approximately 3 months.',
      ],
      images: [
        { placeholder: 'Book Illustration', alt: 'Seemore and Dolles book illustrations', src: '/life.png' },
      ],
    },

    {
      id: 'tshirt-kaft',
      title: 'T-shirt designs for Kaft',
      description: [
        'Over 20 designs for a local t-shirt store with puns, funny wordplays of band names, sarcastic use of pop culture and contemporary memes. Some personal favorites consisted of Linkedin Park, Rage against the vending machine and the Sigma man.',
      ],
      images: [
        { placeholder: 'T-shirt Design Examples', alt: 'T-shirt designs with puns and wordplay', src: '/tshirts.png' },
      ],
    },
    {
      id: 'mission-bay',
      title: 'Mission Bay Vintage map',
      description: [
        'Delineated a modern map of Mission Bay Park in San Diego. The poster was made for print in A0 size. The style of the map was vintage/treasure. Landmarks and other notable sections were custom-illustrated.',
      ],
      images: [
        { placeholder: 'Mission Bay Vintage Map', alt: 'Vintage style Mission Bay Park map', src: '/map.png' },
      ],
    },

  ],
};

export const movieProjects: ProjectCategory = {
  id: 'movies',
  title: 'MOVIES',
  subtitle: 'PROJECTS',
  icon: {
    type: 'text',
    content: '🎬',
  },
  gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
  seoKeywords: [
    'video production',
    'cinematography',
    'film projects',
    'vimeo',
    'video editing',
    'motion design',
  ],
  projects: [
    {
      id: 'movie-title',
      title: 'Party Pooper (2017)',
      description: [
        'A party is taking place in an office and a businessman is playing Russian roulette alone in his room, a colleague approaches him and joins him for the game, as they bond a friendship they both join the party.',
      ],
      images: [
        {
          src: 'https://player.vimeo.com/video/245259107?h=afc91f8eb3',
          alt: 'Party Pooper (2017)',
          placeholder: 'Video placeholder text'
        }
      ],
    },
      {
      id: 'movie-title',
      title: '30M (2017)',
      description: [
        'This short film is the directors recreation of an actual dialogue that took place in a bus he was on once, The dialogue is between a strange, obsessive, schizophrenic man and a young student and is mainly about the barriers of expression.',
      ],
      images: [
        {
          src: 'https://player.vimeo.com/video/245251582?h=ccf172fd48',
          alt: '30M (2017)',
          placeholder: 'Video placeholder text'
        }
      ],
    },
  ],
};

export const allProjects = [figmaProjects, vectorProjects, pixelProjects, movieProjects];
