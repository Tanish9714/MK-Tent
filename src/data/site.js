import maroonTent from '../assets/images/WhatsApp Image 2026-08-06 at 12.24.25 PM.jpeg';
import pinkDrape from '../assets/images/WhatsApp Image 2026-08-06 at 12.24.32 PM.jpeg';
import floralLook from '../assets/images/WhatsApp Image 2026-08-06 at 12.24.33 PM.jpeg';
import jharokhaWarm from '../assets/images/WhatsApp Image 2026-08-06 at 12.24.34 PM.jpeg';
import jharokhaPink from '../assets/images/WhatsApp Image 2026-08-06 at 12.24.36 PM.jpeg';
import haveliHall from '../assets/images/WhatsApp Image 2026-08-06 at 12.25.36 PM.jpeg';
import chariot from '../assets/images/WhatsApp Image 2026-08-06 at 12.25.39 PM.jpeg';
import sheeshMahal from '../assets/images/WhatsApp Image 2026-08-06 at 12.26.31 PM.jpeg';
import thronesDetail from '../assets/images/details/thrones.jpg';
import swanDetail from '../assets/images/details/swan.jpg';
import statuesDetail from '../assets/images/details/statues.jpg';
import rajmahalArch from '../assets/images/details/rajmahal-arch.jpg';
import processFilm from '../assets/video/mk-tent-truck-to-stage.mp4';
import { BowlSteam, Crown } from '@phosphor-icons/react';

// Business details live here so they only need changing in one place.
export const BRAND = {
  name: 'MK Tent',
  phoneDisplay: '+91 97145 49800',
  phoneHref: 'tel:+919714549800',
  whatsappNumber: '919714549800',
  email: 'tanishsuthar2316@gmail.com',
  city: 'Bhildi, Banaskantha, Gujarat 385530',
};

export const HERO_IMAGE = maroonTent;
// Arch-window photo: the rani pink Rajmahal, cropped so the crest sits under the arch top.
export const HERO_MOBILE_IMAGE = rajmahalArch;

export const OCCASIONS = [
  'Weddings',
  'Receptions',
  'Ganesh Utsav',
  'Navratri',
  'Satsang and katha',
  'Religious processions',
];

export const STAGES = [
  {
    id: 'rajmahal',
    name: 'Rajmahal',
    summary:
      'Gold carved façade with domed turrets, sun-wheel thrones and a swan settee. Change the drapes to change the whole mood.',
    suits: 'Weddings, receptions, satsang',
    looks: [
      { label: 'Maroon tent', src: maroonTent, alt: 'Rajmahal stage with gold carved pillars and domes against a maroon tent backdrop' },
      { label: 'Rani pink', src: pinkDrape, alt: 'Rajmahal stage dressed with bright rani pink drapes and carved thrones' },
      { label: 'With florals', src: floralLook, alt: 'Rajmahal stage topped with fresh flower garlands' },
    ],
  },
  {
    id: 'jharokha',
    name: 'Jharokha Palace',
    summary:
      'Tiers of jharokha balconies with red curtains, a central throne under a carved canopy and a cloud-set swan throne at the side.',
    suits: 'Weddings, large community events',
    looks: [
      { label: 'Warm tone', src: jharokhaWarm, alt: 'Jharokha Palace stage with our crew finishing the setup' },
      { label: 'Pink tone', src: jharokhaPink, alt: 'Jharokha Palace stage with rows of sun-wheel thrones and a central throne' },
    ],
  },
  {
    id: 'haveli',
    name: 'Haveli Darbar',
    summary:
      'A long haveli frontage with jaali panels, carved seats and a sky backdrop. Shown here dressed for a family function.',
    suits: 'Halls, birthdays, family functions',
    looks: [
      { label: 'Banquet hall', src: haveliHall, alt: 'Haveli Darbar stage set up inside a banquet hall' },
    ],
  },
  {
    id: 'sheesh',
    name: 'Sheesh Mahal',
    summary:
      'A two-storey pink palace façade built for open grounds, with carved side ornaments and a central jharokha.',
    suits: 'Open-air events, festivals, processions',
    looks: [
      { label: 'Open ground', src: sheeshMahal, alt: 'Outdoor two storey pink palace stage with carved side ornaments' },
    ],
  },
];

// Photo tiles use `src` (+ `focus` to position it, optional `zoom` to close in on that point). Tiles without a photo yet use `icon` and render as artwork;
// add a `src` to any of them once you have a picture and it switches to a photo tile automatically.
export const RENTALS = [
  {
    id: 'stage',
    title: 'Stage sets',
    line: 'Full palace façades with domes, carved pillars, jharokhas and arches.',
    src: jharokhaPink,
    focus: '50% 64%',
    zoom: 1.3,
    alt: 'Complete palace stage set with carved pillars, domes and thrones',
  },
  {
    id: 'chariot',
    title: 'Horse chariots',
    line: 'Life-size rath with four white horses for baraats, entries and processions.',
    src: chariot,
    focus: '55% 55%',
    alt: 'Golden chariot pulled by four white horse figures on a decorated platform',
  },
  {
    id: 'statues',
    title: 'Statues',
    line: 'Deity, royal and warrior figures for stages, entries and tableaux.',
    src: statuesDetail,
    focus: '50% 12%',
    alt: 'Statue of a royal figure with folded hands in front of a gold halo, with lion figures on both sides',
  },
  {
    id: 'animals',
    title: 'Animal figures',
    line: 'Life-size horses, lions, swans and more, made to look real.',
    src: swanDetail,
    focus: '50% 22%',
    alt: 'White swan figures on a blue cloud set',
  },
  {
    id: 'thrones',
    title: 'Thrones and seating',
    line: 'Sun-wheel thrones, maharaja chairs and carved sofas.',
    src: thronesDetail,
    focus: '50% 15%',
    alt: 'Close view of carved sun-wheel throne chairs',
  },
  {
    id: 'brass',
    title: 'Brass cutlery and patali',
    line: 'Brass thalis, bowls and glasses, served on patali for a traditional meal.',
    icon: BowlSteam,
  },
  {
    id: 'dresses',
    title: 'Maharaja dresses',
    line: 'Royal costumes, safas and jewellery for the groom, guests and performers.',
    icon: Crown,
  },
];

export const PROCESS_IMAGE = rajmahalArch;
// Short film of a full job, from loading the truck to clearing the site.
export const PROCESS_FILM = processFilm;
// Poster: the Rajmahal stage dressed in rani pink.
export const PROCESS_FILM_POSTER = pinkDrape;
export const FEATURE_IMAGE = chariot;

export const GALLERY = [
  { src: maroonTent, alt: 'Rajmahal stage against a maroon tent backdrop', caption: 'Rajmahal, maroon tent' },
  { src: statuesDetail, alt: 'Statue of a royal figure with lions on the chariot', caption: 'Statues on the chariot' },
  { src: chariot, alt: 'Golden horse chariot on an open ground', caption: 'Horse chariot on an open ground' },
  { src: jharokhaPink, alt: 'Jharokha Palace stage in pink tones', caption: 'Jharokha Palace, pink tone' },
  { src: sheeshMahal, alt: 'Sheesh Mahal outdoor palace stage', caption: 'Sheesh Mahal, outdoor build' },
  { src: pinkDrape, alt: 'Rajmahal stage with rani pink drapes', caption: 'Rajmahal, rani pink' },
  { src: haveliHall, alt: 'Haveli Darbar stage in a banquet hall', caption: 'Haveli Darbar, banquet hall' },
  { src: jharokhaWarm, alt: 'Jharokha Palace stage during setup', caption: 'Jharokha Palace, during setup' },
  { src: floralLook, alt: 'Rajmahal stage with fresh florals', caption: 'Rajmahal, with florals' },
];

export const EVENT_TYPES = [
  'Wedding or reception',
  'Religious or festival',
  'Community or public event',
  'Corporate event',
  'School or college',
  'Something else',
];
