
export interface Tag {
  name: string;
  icon: string;
}

export interface Link {
  github: string
  vercel: string
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: Tag[];
  image: string;
  link: Link
}

const vue: Tag = { name: 'Vue 3', icon: 'devicon-vuejs-plain colored'}
const ts: Tag = { name: 'Typescript', icon: 'devicon-typescript-plain colored'}
const supabase: Tag = { name: 'Supabase', icon: 'devicon-supabase-plain colored'}

export const projects: Project[] = [
  {
    id: 1,
    title: 'HuddleUp',
    description: 'A room making platform that helps with managing tasks',
    tags: [vue, ts, supabase],
    image: '/images/HuddleUp.png',
    link: { github: 'https://github.com/Side-Projs/HuddleUP', vercel: 'https://huddle-up-phi.vercel.app/' }
  },
]
