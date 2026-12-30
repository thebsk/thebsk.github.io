import portrait from '../assets/me.jpg';
import solunarForecast from '../assets/sol1.jpg';
import solunarHourly from '../assets/sol2.jpg';
import swipelleHome from '../assets/swi1.jpg';
import swipelleLibrary from '../assets/swi2.jpg';

export interface Fact { label: string; value: string }
export interface Link { label: string; url: string }
export interface CaseStudy { id: string; name: string; role: string; via?: string; link?: Link; title: string; body: string[]; facts: Fact[] }
export interface Product { name: string; tagline: string; body: string; stats: Fact[]; links: Link[]; images: { src: ImageMetadata; alt: string }[]; background: string }
export interface Problem { title: string; body: string }

export const contact = {
  email: 'buraksinankarabulut@gmail.com',
  linkedin: 'https://www.linkedin.com/in/buraksinankarabulut',
  github: 'https://github.com/thebsk',
  cv: '/Burak-Sinan-Karabulut-CV.pdf',
};

export const meta = {
  title: 'Burak Sinan Karabulut, Senior Android Engineer',
  description: 'Senior Android engineer with 10 years of experience in legacy migrations, rebuilds, Jetpack Compose and Kotlin Multiplatform.',
  jobTitle: 'Senior Android Engineer',
};

export const header = {
  name: 'Burak Sinan Karabulut',
  nav: [
    { label: 'Work', url: '#work' },
    { label: 'Products', url: '#products' },
    { label: 'Contact', url: '#contact' },
  ] satisfies Link[],
};

export const hero = {
  title: 'Large Android apps, modernised while they keep shipping.',
  intro: "I'm a senior Android engineer with 10 years of experience. I take on the work teams tend to postpone: legacy migrations, rebuilds, and the move to Compose and Kotlin Multiplatform.",
  primary: { label: 'See the work', url: '#work' } satisfies Link,
  secondary: { label: 'Write to me', url: `mailto:${contact.email}` } satisfies Link,
  portrait: { src: portrait, alt: 'Portrait of Burak Sinan Karabulut' },
};

export const shareImage = {
  url: '/og.png',
  width: '1200',
  height: '630',
  alt: `${hero.title} ${header.name}, with his portrait.`,
};

export const notFound = {
  title: "This page doesn't exist.",
  home: { label: 'Go to the home page', url: '/' } satisfies Link,
};

export const workedOn = {
  label: "Apps I've worked on",
  apps: [
    { label: 'mobile.de', url: '#mobile-de' },
    { label: 'Property Finder', url: '#property-finder' },
    { label: 'My Vodafone', url: '#my-vodafone' },
    { label: 'Goller Cepte', url: '#goller-cepte' },
  ] satisfies Link[],
};

export const sections = {
  work: { title: 'Selected work' },
  recommendation: { label: 'Recommendation' },
  products: {
    title: 'Products I build and run myself',
    intro: 'Both run on Android and iOS from shared Kotlin code. I take them from the first sketch to the store release.',
  },
  problems: { title: 'Problems I know well' },
  contact: {
    title: 'Tell me about your app.',
    lead: "A few lines are enough. I'll tell you how I would approach it.",
    location: 'Based in Türkiye (GMT+3). Remote, or hybrid in Istanbul.',
    links: [
      { label: 'LinkedIn', url: contact.linkedin },
      { label: 'GitHub', url: contact.github },
      { label: 'CV (PDF)', url: contact.cv },
    ] satisfies Link[],
  },
};

const googlePlay = (id: string): Link => ({ label: 'Google Play', url: `https://play.google.com/store/apps/details?id=${id}` });
const appStore = (path: string): Link => ({ label: 'App Store', url: `https://apps.apple.com/us/app/${path}` });
const downloads = (value: string): Fact => ({ label: 'Downloads on Google Play', value });

export const cases: CaseStudy[] = [
  {
    id: 'mobile-de',
    name: 'mobile.de',
    role: 'Senior Android Developer, 2025 to 2026',
    via: 'Adesso Turkey',
    link: googlePlay('de.mobile.android.app'),
    title: 'Replacing a legacy component without a freeze',
    body: [
      'A large legacy MVP component had to move to MVVM while the app kept shipping. I designed the migration and led it in small tasks, each one deliverable on its own.',
      'I built the process around unit, UI and integration tests, so that the architecture could change step by step with high confidence. The migration was still in progress when I left in August 2026.',
    ],
    facts: [
      downloads('10M+'),
      { label: 'Approach', value: 'Strangler fig migration' },
      { label: 'Safety net', value: 'Unit, UI and integration tests' },
    ],
  },
  {
    id: 'property-finder',
    name: 'Property Finder',
    role: 'Senior Android Developer, 2021 to 2025',
    link: googlePlay('ae.propertyfinder.propertyfinder'),
    title: 'A full rebuild on a new architecture',
    body: [
      'With the team, I rebuilt the app on a hybrid MVVM and MVI architecture and led its adoption. The new interface is in Jetpack Compose, including a wrapper I wrote for the Mapbox SDK.',
    ],
    facts: [
      downloads('1M+'),
      { label: 'Scope', value: 'From scratch' },
      { label: 'Performance control', value: 'Macrobenchmark baselines' },
    ],
  },
  {
    id: 'my-vodafone',
    name: 'My Vodafone',
    role: 'Android Developer, 2020 to 2021',
    via: 'Loodos',
    link: googlePlay('com.vodafone.selfservis'),
    title: "One country's features, ready for the others",
    body: [
      'I turned features built for Turkey into configurable modules with a stable API, so that Vodafone markets worldwide could integrate them. I worked with teams in the UK and Egypt.',
    ],
    facts: [downloads('50M+'), { label: 'Unit test coverage', value: '80%+' }],
  },
  {
    id: 'goller-cepte',
    name: 'Goller Cepte, Turkcell',
    role: 'Android Developer, 2018 to 2020',
    via: 'Solid-ICT',
    title: 'A football app suite rebuilt in Kotlin',
    body: ['I rebuilt the apps with Jetpack and added live updates, video, background audio and in-app payments.'],
    facts: [
      { label: 'Monthly active users', value: '1.5M' },
      { label: 'Smaller APK', value: '60%' },
      { label: 'App stability', value: '99.5%' },
    ],
  },
  {
    id: 'satellitetracker',
    name: 'SatelliteTracker',
    role: 'Sample app, 2025',
    link: { label: 'GitHub', url: `${contact.github}/SatelliteTracker` },
    title: 'Code you can read',
    body: [
      'My client work is private, so this small Compose app shows how I structure code: MVI built with Kotlin delegation instead of a base class, with Room, Hilt, and unit and UI tests.',
    ],
    facts: [{ label: 'Built with', value: 'MVI, Compose, Room, Hilt' }],
  },
];

export const recommendation = {
  lead: '“What I really appreciated about Burak is how independent and reliable he is, you can always count on him to get things done and done well.”',
  second: '“His passion for learning is inspiring, and he’s become a real expert in Jetpack Compose.”',
  name: 'Doaa Fouad',
  source: 'Android Engineer, Property Finder. LinkedIn, August 2025.',
};

export const products: Product[] = [
  {
    name: 'Solunar Time',
    tagline: 'Fishing and hunting forecasts',
    body: 'Combines moon, tide and weather data into a daily activity forecast.',
    stats: [downloads('100K+'), { label: 'Google Play rating', value: '4.7' }],
    links: [googlePlay('tr.solunar_forecast'), appStore('solunar-time-hunt-fish/id1488021409')],
    images: [
      { src: solunarForecast, alt: 'Solunar Time forecast screen with a 97 percent rating' },
      { src: solunarHourly, alt: 'Solunar Time hourly activity and weather screen' },
    ],
    background: '#d3e2e3',
  },
  {
    name: 'Swipelle',
    tagline: 'Carousel and collage editor',
    body: 'A layered canvas editor with templates, cutouts and seamless multi-slide export.',
    stats: [{ label: 'Launched on both stores', value: '2026' }],
    links: [googlePlay('com.swipelle.app'), appStore('swipelle-carousel-grid-maker/id6822677247')],
    images: [
      { src: swipelleHome, alt: 'Swipelle home screen with a magazine template' },
      { src: swipelleLibrary, alt: 'Swipelle template library' },
    ],
    background: '#e6dcd3',
  },
];

export const problems: Problem[] = [
  {
    title: 'Every change to the old code feels risky',
    body: 'I start with tests around what exists, then replace it in small steps that can each be released on their own.',
  },
  {
    title: 'The move to Compose has stalled',
    body: 'I have built Compose interfaces in a production app, wrapped a view-based SDK for it, and measured performance along the way.',
  },
  {
    title: 'Android and iOS are built twice',
    body: 'I ship two products, each from one Kotlin codebase, and I know which parts are better left native.',
  },
];
