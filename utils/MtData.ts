import AnkiQuikcer from '@/public/images/anki_quikcer.png'
import HairCome from '@/public/images/haircome.jpg'
import TalkFrogUpwork from '@/public/images/talk_frog_upwork.jpg'

export const HEADER_MENU = [
  'header.nabs.about',
  'header.nabs.experience',
  'header.nabs.recommendations',
  'header.nabs.portfolio',
  'header.nabs.contact'
]

export const TIME_LINE_ITEM_KEYS = ['MYMUSIC', 'FINDMYADU', 'STUDYPOCKET', 'SIGNITE', 'TDC', 'WINOO']

export const TECH_STACKS: { [key: string]: { name: string } } = {
  VUE: { name: 'Vue.js' },
  TS: { name: 'TypeScript' },
  NUXT: { name: 'Nuxt.js' },
  AWS: { name: 'AWS' },
  REACT: { name: 'React' },
  PYTHON: { name: 'Python' },
  NEXT: { name: 'Next.js' },
  FASTAPI: { name: 'FastAPI' },
  NODE: { name: 'Node.js' },
  EXPRESS: { name: 'Express' },
  JQUERY: { name: 'jQuery' },
  HTML: { name: 'HTML' },
  CSS: { name: 'CSS' },
  SASS: { name: 'Sass' },
  GIT: { name: 'Git' },
  GITHUB: { name: 'GitHub' },
  RUBY: { name: 'Ruby' },
  RAILS: { name: 'Ruby on Rails' },
  MYSQL: { name: 'MySQL' },
  LINUX: { name: 'Linux' },
  DOCKER: { name: 'Docker' },
  JS: { name: 'JavaScript' },
  RECOIL: { name: 'Recoil' },
  JOTAI: { name: 'Jotai' },
  TAIL: { name: 'Tailwind CSS' },
  MUI: { name: 'Material UI' },
  VITEST: { name: 'Vitest' },
  STORYBOOK: { name: 'Storybook' },
  VUETIFY: { name: 'Vuetify' },
  PINIA: { name: 'Pinia' },
  VUEX: { name: 'Vuex' }
}

export const MAIL_ADDRESS = 'naoya.ishizaka.tech@gmail.com'

export const PROJECTS = [HairCome, TalkFrogUpwork, AnkiQuikcer]

export const LINKEDIN_RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/naoya-ishizaka/details/recommendations/'
export const RECOMMENDATION_COUNT = 2
