import { createFileRoute } from '@tanstack/react-router';
import { JourneyExperience } from '@/components/immersive/journey-experience';

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({
    meta: [
      { title: 'Sidoine Ahizigbe — Entrepreneuriat, technologie & innovation' },
      { name: 'description', content: 'Découvrez Sidoine Ahizigbe, son parcours en Froid & Climatisation à l’UNSTIM, ses projets et KONFORTECH BÉNIN, à travers un univers personnel en trois dimensions.' },
      { property: 'og:title', content: 'Sidoine Ahizigbe — Building Tomorrow.' },
      { property: 'og:description', content: 'Entrepreneuriat, technologie et innovation. Le parcours et les projets de Sidoine Ahizigbe, fondateur de KONFORTECH BÉNIN à Abomey.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: JourneyExperience,
});
