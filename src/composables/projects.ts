
export interface Tag {
  name: string;
  icon: string;
}

export interface Link {
  github?: string 
  vercel?: string 
  itch? : string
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
const mapbox: Tag = { name: 'Mapbox', icon: 'devicon-mapbox-original' }
const godot: Tag = { name: 'Godot', icon: 'devicon-godot-plain' }
const threejs: Tag = { name: 'ThreeJs', icon: 'devicon-threejs-original' }

export const projects: Project[] = [
  {
    id: 1,
    title: 'HuddleUp',
    description: 'A room making platform that helps with managing tasks',
    tags: [vue, ts, supabase],
    image: '/images/HuddleUp.png',
    link: { github: 'https://github.com/Side-Projs/HuddleUP', vercel: 'https://huddle-up-phi.vercel.app/' }
  },
  {
    id: 2,
    title: 'MeetUp',
    description: 'A platform that helps users find a fair place to meet',
    tags: [vue, ts, mapbox ],
    image: '/images/meet-up.png',
    link: { github: 'https://github.com/DareDevilLuc/MeetUP', vercel: 'https://meet-up-hazel.vercel.app/' }
  },
  {
    id: 3,
    title: 'Crossroads of Us',
    description: 'An anomaly finding game inspired by Exit 8, uploaded to itch.io',
    tags: [godot],
    image: '/images/crossroads.jpg',
    link: { github: 'https://github.com/DareDevilLuc/Game-Jam', itch: 'https://extrarice.itch.io/crossroads-of-us' }
  },
  {
    id: 4,
    title: 'Look Productions',
    description: 'Created a website for Look Productions',
    tags: [vue, threejs],
    image: '/images/look-prod.png',
    link: { vercel: 'https://alookproduction.com' }
  },
  {
    id: 5,
    title: 'Scrum Up',
    description: 'Vibe coded app for scrum masters to help agile development for IBM Hackathon',
    tags: [vue, supabase],
    image: '/images/scrum.png',
    link: { github: 'https://github.com/DareDevilLuc/scrum-up', vercel: 'https://scrum-up-eight.vercel.app/login' }
  }
]
