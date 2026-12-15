import medisysImg from '../assets/projects/medisys-official.png';
import playgroundImg from '../assets/projects/playground.png';
import taskmanagerImg from '../assets/projects/task-manager.png';
import imgAstroBlog from '../assets/projects/astro-blog.png';
import imgCookies from '../assets/projects/cookies.png';
import toolsBuildImg from '../assets/projects/tools-build.png';
import sakuraUiImg from '../assets/projects/sakura-ui.png';
import { thumb } from '../lib/github';

export interface ProjectTag {
  name: string;
  icon: string;
}

export interface Project {
  img: string;
  alt: string;
  title: string;
  description: string;
  github: string;
  demo?: string;
  tags: ProjectTag[];
}

const GH = 'https://github.com/DylanZM';

export const allProjects: Project[] = [
  {
    img: medisysImg.src,
    alt: 'MediSys',
    title: 'MediSys',
    description: 'A management system for clinics and hospitals.',
    github: `${GH}/medisys`,
    tags: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: taskmanagerImg.src,
    alt: 'Task Manager',
    title: 'Task Manager',
    description: 'Task management app with authentication and real-time boards.',
    github: `${GH}/task-manager`,
    demo: 'https://task-manager-sigma-pied-92.vercel.app/login',
    tags: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: playgroundImg.src,
    alt: 'Playground',
    title: 'Playground',
    description: 'Online compiler Playground for C/C++.',
    github: `${GH}/cgo`,
    demo: 'https://cgo-playground.onrender.com/',
    tags: [
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: toolsBuildImg.src,
    alt: 'ToolsBuild',
    title: 'ToolsBuild',
    description: 'A curated catalog of resources, tools and components for developers.',
    github: `${GH}/ToolsBuild`,
    demo: 'https://tools-build.vercel.app/',
    tags: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: sakuraUiImg.src,
    alt: 'Sakura UI',
    title: 'Sakura UI',
    description: 'A component library with a manga soul: springs, onomatopoeia and ink.',
    github: `${GH}/sakura-ui`,
    demo: 'https://sakura-ui.vercel.app/',
    tags: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: thumb('Api-clinica', 'Python'),
    alt: 'Api-clinica',
    title: 'Api-clinica',
    description: 'REST API for managing a clinic.',
    github: `${GH}/Api-clinica`,
    tags: [{ name: 'Python', icon: 'python' }],
  },
  {
    img: imgAstroBlog.src,
    alt: 'Astro-app',
    title: 'Astro-app',
    description: 'Personal blog built with Astro and TypeScript.',
    github: `${GH}/Astro-app`,
    demo: 'https://astro-blog-zm.vercel.app',
    tags: [
      { name: 'Astro', icon: 'astro' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    img: thumb('beautyroom', 'Next.js'),
    alt: 'beautyroom',
    title: 'beautyroom',
    description: 'Booking platform for beauty salons.',
    github: `${GH}/beautyroom`,
    tags: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: thumb('bleach_Clone', 'HTML'),
    alt: 'bleach_Clone',
    title: 'bleach_Clone',
    description: 'Fan-made Bleach website clone.',
    github: `${GH}/bleach_Clone`,
    demo: 'https://bleach-clone-page.vercel.app',
    tags: [
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: imgCookies.src,
    alt: 'Cookies-challenge',
    title: 'Cookies-challenge',
    description: 'Daily AI-generated challenges.',
    github: `${GH}/Cookies-challenge`,
    demo: 'https://cookies-challenge-game.vercel.app/',
    tags: [
      { name: 'Astro', icon: 'astro' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    img: thumb('Poke-Tui', 'Go'),
    alt: 'Poke-Tui',
    title: 'Poke-Tui',
    description: 'A Pokédex built in the terminal.',
    github: `${GH}/Poke-Tui`,
    tags: [{ name: 'Go', icon: 'go' }],
  },
  {
    img: thumb('Roblox-Bot', 'Python'),
    alt: 'Roblox-Bot',
    title: 'Roblox-Bot',
    description: 'Discord bot that connects to Roblox.',
    github: `${GH}/Roblox-Bot`,
    tags: [{ name: 'Python', icon: 'python' }],
  },
  {
    img: thumb('ZynChat', 'TypeScript'),
    alt: 'ZynChat',
    title: 'ZynChat',
    description: 'Real-time chat application.',
    github: `${GH}/ZynChat`,
    tags: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
];
