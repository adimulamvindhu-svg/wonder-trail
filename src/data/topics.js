// Core topic catalog for Wonder Trail.
// Easy to extend: add a new topic object and link levels to its `id`.

export const TOPICS = [
  {
    id: 'animals',
    title: 'Animals',
    subtitle: 'Sounds, homes & amazing creatures',
    emoji: '🐘',
    image: './images/topic-animals.jpg',
    color: '#FF8C42',
    colorDark: '#D96B27',
    bgSoft: '#FFF2E6',
    levelRange: [1, 15],
    chapterTitle: 'Animal Meadow',
    description: 'Meet friendly farm, forest, jungle, and ocean pals!',
  },
  {
    id: 'nature',
    title: 'Nature',
    subtitle: 'Plants, weather & our green Earth',
    emoji: '🌿',
    image: './images/topic-nature.jpg',
    color: '#34A853',
    colorDark: '#237D3B',
    bgSoft: '#EAF8EE',
    levelRange: [16, 28],
    chapterTitle: 'Whispering Woods',
    description: 'Explore blooming flowers, rainbows, seasons, and trees!',
  },
  {
    id: 'space',
    title: 'Space',
    subtitle: 'Planets, stars & sunny skies',
    emoji: '🚀',
    image: './images/topic-space.jpg',
    color: '#7B5CFF',
    colorDark: '#5A3FD6',
    bgSoft: '#F2EEFF',
    levelRange: [29, 40],
    chapterTitle: 'Starry Skyway',
    description: 'Zoom past friendly planets, twinkling stars, and the Moon!',
  },
  {
    id: 'everyday',
    title: 'Everyday Life',
    subtitle: 'Healthy habits, safety & kindness',
    emoji: '🏠',
    image: './images/topic-everyday.jpg',
    color: '#2196F3',
    colorDark: '#1670BA',
    bgSoft: '#E8F4FE',
    levelRange: [41, 50],
    chapterTitle: 'Sunny Neighborhood',
    description: 'Practice smart habits, safety rules, and helpful skills!',
  },
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
