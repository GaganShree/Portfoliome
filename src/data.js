// Edit your details here. Links/tech appear automatically once filled in.
export const name = 'Gagan Shree'
export const avatar = '/gagan.jpg'
export const minecraftImage = '/minecraft-avatar.jpg'
export const valorantImage = '/valorant-sage.jpg'

export const links = {
  Email: '',     // e.g. 'mailto:you@example.com'
  GitHub: '',    // e.g. 'https://github.com/username'
  LinkedIn: '',  // e.g. 'https://linkedin.com/in/username'
  Instagram: '', // e.g. 'https://instagram.com/username'
}

export const nav = [
  ['about', 'About'],
  ['journey', 'Journey'],
  ['projects', 'Projects'],
  ['space', 'My Space'],
  ['beyond', 'Games'],
  ['contact', 'Contact'],
]

export const journey = [
  {
    version: 'v0.1',
    when: 'Class 10',
    title: 'The beginning',
    tag: 'ORIGIN',
    points: [
      'Built GutarGu, my first chatting application',
      'Started exploring how applications work',
      'Took my first steps into development',
    ],
  },
  {
    version: 'v0.2',
    when: 'Class 11',
    title: 'Growing further',
    tag: 'MOMENTUM',
    points: [
      'Completed Nivas',
      'Started building Vilo (in progress)',
      'Kept exploring app development and improving my skills',
    ],
  },
]

// preview: 'chat' | 'nivas' | 'vilo' | 'generic'
export const projects = [
  {
    id: 'gutargu',
    index: '01',
    name: 'GutarGu',
    category: 'Messaging application',
    when: 'Class 10',
    status: 'Completed',
    story: 'My first chatting application, built in Class 10. This is where my development journey began.',
    tech: [],
    image: '',
    github: '',
    demo: '',
    first: true,
    preview: 'chat',
  },
  {
    id: 'nivas',
    index: '02',
    name: 'Nivas',
    category: 'Application development',
    when: 'Class 11',
    status: 'Completed',
    story: 'One of my Class 11 projects — build completed.',
    tech: [],
    image: '',
    github: '',
    demo: '',
    preview: 'nivas',
  },
  {
    id: 'vilo',
    index: '03',
    name: 'Vilo',
    category: 'Application development',
    when: 'Class 11',
    status: 'In progress',
    story: 'Another application from Class 11 — currently in progress.',
    tech: [],
    image: '',
    github: '',
    demo: '',
    preview: 'vilo',
  },
]

export const themes = [
  { id: 'honey', label: 'Honey', note: 'Warm Amber', swatch: '#e5b06e' },
  { id: 'sage', label: 'Sage', note: 'Soft Green', swatch: '#8fb596' },
  { id: 'terracotta', label: 'Clay', note: 'Warm Terracotta', swatch: '#d97c6b' },
]

// MP3 files live in /public/music/
export const tracks = [
  {
    id: 'wildflower',
    title: 'WILDFLOWER (Live)',
    artist: 'Billie Eilish',
    mood: 'Favorite',
    duration: 260,
    src: '/music/wildflower.mp3',
    cover: '',
    accent: '#e5b06e',
  },
  {
    id: 'phool',
    title: 'Phool · پھول',
    artist: 'AUR',
    mood: 'Chill',
    duration: 220,
    src: '/music/phool.mp3',
    cover: '',
    accent: '#8fb596',
  },
  {
    id: 'akuma-no-ko',
    title: 'Akuma no Ko',
    artist: 'Ai Higuchi',
    mood: 'Anime',
    duration: 245,
    src: '/music/akuma-no-ko.mp3',
    cover: '',
    accent: '#d97c6b',
  },
  {
    id: 'homura',
    title: 'Homura',
    artist: 'Demon Slayer · Mugen Train',
    mood: 'Anime',
    duration: 275,
    src: '/music/homura.mp3',
    cover: '',
    accent: '#e5b06e',
  },
]
