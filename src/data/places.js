import { CITY_CENTER } from '../constants'
const at = (dLat, dLng) => [CITY_CENTER[0] + dLat, CITY_CENTER[1] + dLng]

export const CATEGORIES = ['Landmark', 'Entertainment', 'Business', 'Culture', 'Dining', 'Living', 'Nature', 'Learning']

export const PLACES = [
  { id: 'experience-centre', name: 'The Experience Centre', category: 'Culture', image: 'experience', coords: at(0.002, -0.003),
    description: 'A contemporary interpretation of Nigerian architecture, with outdoor terraces and lounge spaces. The welcome point for visitors. ' },
  { id: 'indoor-arena', name: "Africa's Largest Indoor Arena", category: 'Entertainment', image: 'arena', coords: at(0.006, -0.006),
    description: 'A glowing, woven-façade venue for live events, sport and shows, inspired by traditional Nigerian craft.' },
  { id: 'tallest-tower', name: "Africa's Tallest Tower", category: 'Landmark', image: 'welcome', coords: at(0.004, 0.004),
    description: 'Rising over 450 metres, a landmark for premium living and offices with panoramic views.' },
  { id: 'acw-boulevard', name: 'ACW Boulevard', category: 'Business', image: 'boulevard', coords: at(0, 0.003),
    description: 'The commercial spine of the city: offices, retail and dining along a tree-lined street.' },
  { id: 'ravine-quarter', name: 'The Ravine Quarter', category: 'Culture', image: 'ravine', coords: at(-0.003, 0.001),
    description: 'Galleries, studios and public art connecting both sides of the water.' },
  { id: 'central-plaza', name: 'Central Plaza', category: 'Dining', image: 'plaza', coords: at(-0.001, -0.001),
    description: 'Open-air dining, events and fountains at the heart of the city.' },
  { id: 'everyday-street', name: 'Everyday Street', category: 'Dining', image: 'everyday', coords: at(-0.004, -0.004),
    description: 'Cafés, a golf lounge and neighbourhood shops for day-to-day life.' },
  { id: 'garden-terrace', name: 'Garden Terrace Residences', category: 'Living', image: 'street', coords: at(-0.006, 0.004),
    description: 'Mid-density homes with shared courtyards and green spines.' },
  { id: 'riverside-trails', name: 'Riverside Park & Trails', category: 'Nature', image: 'ravine', coords: at(-0.007, -0.001),
    description: 'Walking, cycling and fitness along the river corridor.' },
  { id: 'knowledge-quarter', name: 'Knowledge Quarter', category: 'Learning', image: 'street', coords: at(0.007, 0.002),
    description: 'A campus, research and tech hub for universities and start-ups.' },
]
