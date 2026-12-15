export type WashiColor = 'peach' | 'sage' | 'rose' | 'cream';

export type StickyTone = 'cream' | 'peach' | 'sage' | 'rose';

export interface StickyNoteItem {
  id: string;
  /** Supports `{totalDays}` placeholder so the days count updates automatically */
  headline: string;
  subtext?: string;
  tone: StickyTone;
  rotate: number;
  icon: 'heart' | 'coffee' | 'sparkles' | 'infinity';
}

export interface MemoryItem {
  id: string;
  /** Put your real photos in `/public/photos/` and update paths here, e.g. `/photos/first-date.jpg` */
  imageUrl: string;
  /** Optional CSS object-position inside the Polaroid frame (e.g. '50% 80%') */
  imagePosition?: string;
  caption: string;
  date: string;
  location?: string;
  note: string;
  tilt: number;
  tapeColor: WashiColor;
}

export interface GiftOption {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  highlights?: string[];
  badge: string;
  iconName: 'perfume' | 'headphones' | 'camera';
  accentColor: 'rose' | 'sage' | 'peach';
  /** Optional photo URL if you want to show a specific product photo instead of the illustrated badge */
  imageUrl?: string;
}

export interface AnniversaryConfig {
  couple: {
    yourName: string;
    girlfriendName: string;
    anniversaryLabel: string;
    /** ISO-8601 local or offset timestamp of when your relationship began (YYYY-MM-DDTHH:mm:ss) */
    startDateISO: string;
  };
  hero: {
    ribbonTitle: string;
    subtitle: string;
    introNote?: string;
    memoryBoardTitle: string;
    stickyNotes: StickyNoteItem[];
  };
  music: {
    songTitle: string;
    artist: string;
    /** Drop an MP3/M4A/OGG in `/public/music/` and point here; falls back to a soft music-box melody if missing */
    audioSrc: string;
    /** Automatically start music on load (or on first tap on mobile browsers that block unmuted autoplay) */
    autoPlay: boolean;
    /** Shows a tap-to-open scrapbook cover first so mobile browsers unlock audio cleanly on her first tap */
    showWelcomeCover: boolean;
    coverButtonText: string;
  };
  memories: MemoryItem[];
  loveLetter: {
    envelopeLabel: string;
    sealHint: string;
    date: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    postscript?: string;
  };
  giftSection: {
    title: string;
    subtitle: string;
    voucherTitle: string;
    voucherStamp: string;
    resetLinkText: string;
    gifts: GiftOption[];
    notifications: {
      /** Optional Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx") to receive silent email alerts */
      formspreeUrl: string;
      /** Template for the copy/share message (`{{giftTitle}}` is replaced with her choice) */
      shareMessageTemplate: string;
      /** Optional Telegram username without `@` to enable a 1-tap "Send on Telegram" shortcut */
      telegramUsername: string;
    };
  };
}

/**
 * ============================================================================
 *  EASY CUSTOMIZATION CONFIG
 *  Edit your names, start date, photos, love letter, song, and gift details here!
 * ============================================================================
 */
export const anniversaryConfig: AnniversaryConfig = {
  couple: {
    yourName: 'mg mg',
    girlfriendName: 'yee char lay',
    anniversaryLabel: '2nd Anniversary',
    // Set this to your real anniversary date & time (YYYY-MM-DDTHH:mm:ss)
    startDateISO: '2024-12-15T00:00:00',
  },

  hero: {
    ribbonTitle: 'Happy 2nd Anniversary!',
    subtitle: 'Two years of love, laughs, and choosing each other every day.',
    memoryBoardTitle: 'Our Little Memory Board',
    stickyNotes: [
      {
        id: 'days',
        headline: '{totalDays} Days Together',
        tone: 'cream',
        rotate: -2.2,
        icon: 'heart',
      },
      {
        id: 'coffee',
        headline: 'Countless Coffee Dates & Laughs',
        tone: 'peach',
        rotate: 1.8,
        icon: 'coffee',
      },
      {
        id: 'fav',
        headline: '100% My Favorite Person',
        tone: 'sage',
        rotate: -1.4,
        icon: 'sparkles',
      },
      {
        id: 'forever',
        headline: 'Forever to Go',
        tone: 'rose',
        rotate: 2.4,
        icon: 'infinity',
      },
    ],
  },

  music: {
    songTitle: 'Our Cozy Melody',
    artist: 'Year Two Soundtrack',
    // Drop your MP3 into `public/music/our-song.mp3` (see `public/music/README.md`)
    audioSrc: '/music/our-song.mp3',
    autoPlay: true,
    showWelcomeCover: true,
    coverButtonText: 'Open Our Scrapbook 💌',
  },

  memories: [
    {
      id: 'mem-1',
      imageUrl: '/photos/memory-1.jpg',
      imagePosition: '50% 35%',
      caption: 'All smiles & cheek hearts',
      date: 'Year 1',
      note: 'My favorite smile in front of all those flowers.',
      tilt: -2.2,
      tapeColor: 'peach',
    },
    {
      id: 'mem-2',
      imageUrl: '/photos/memory-2.jpg',
      imagePosition: '50% 80%',
      caption: 'By the waves with you',
      date: 'Beach Day',
      note: 'Holding your hand by the sea—peaceful, happy, and my favorite place to be.',
      tilt: 2.0,
      tapeColor: 'sage',
    },
    {
      id: 'mem-3',
      imageUrl: '/photos/memory-3.jpg',
      imagePosition: '50% 35%',
      caption: 'Favorite car ride buddy',
      date: 'On the Road',
      note: 'Every trip is better with you right next to me.',
      tilt: -1.6,
      tapeColor: 'rose',
    },
  ],

  loveLetter: {
    envelopeLabel: 'To My Dearest yee char lay',
    sealHint: 'Tap the wax seal to open',
    date: 'December 15, 2026',
    salutation: 'My dearest yee char lay,',
    paragraphs: [
      'Happy 2nd Anniversary, love. Thank you for turning the past two years into my favorite memories—every laugh, cozy coffee run, and quiet evening with you feels like home.',
      'You are my safe place and my favorite person. Here is to Year Two behind us and so many more sweet adventures ahead together.',
    ],
    closing: 'Forever and always yours,',
    signature: 'mg mg ♡',
    postscript: 'P.S. Don’t forget to pick your gift on the last tab',
  },

  giftSection: {
    title: 'Pick Your Anniversary Gift',
    subtitle: 'Choose the gift your heart wants most ♡',
    voucherTitle: 'Official 2nd Anniversary Gift Voucher',
    voucherStamp: 'Redeemable Anytime with Love',
    resetLinkText: 'Wait, let me peek at the other one',
    gifts: [
      {
        id: 'perfume',
        title: 'Signature Perfume',
        subtitle: 'A sweet scent to remind you of us every day.',
        badge: 'Romantic Classic',
        iconName: 'perfume',
        accentColor: 'rose',
      },
      {
        id: 'headphones',
        title: 'Cozy Headphones',
        subtitle: 'For your favorite playlists, movies, and quiet moments.',
        badge: 'Everyday Comfort',
        iconName: 'headphones',
        accentColor: 'sage',
      },
    ],
    notifications: {
      formspreeUrl: '',
      shareMessageTemplate: 'I picked {{giftTitle}} for our 2nd anniversary! 🥰💝',
      telegramUsername: '',
    },
  },
};
