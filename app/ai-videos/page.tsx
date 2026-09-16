import type { Metadata } from 'next';
import AiVideoExperience from '@/components/AiVideoExperience';
import BackButton from '@/components/BackButton';
import DoodleDecorations from '@/components/DoodleDecorations';

export const metadata: Metadata = {
  title: 'AI Videos - Saman Tinati',
  description: 'AI-generated short-form video and visual storytelling projects by Saman Tinati.',
  keywords: ['AI video', 'generative AI', 'visual storytelling', 'AI filmmaking', 'short-form video'],
};

export default function AiVideosPage() {
  return (
    <section className="project-page ai-videos-page">
      <BackButton />
      <DoodleDecorations />
      <AiVideoExperience />
    </section>
  );
}
