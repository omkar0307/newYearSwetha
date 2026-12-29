export interface CropSettings {
  /** Horizontal focal point percentage (0 = left, 50 = center, 100 = right) */
  x: number;
  /** Vertical focal point percentage (0 = top, 50 = center, 100 = bottom) */
  y: number;
  /** Zoom factor (1 = default cover fit, up to 3) */
  zoom: number;
}

export type OtterVariant =
  | 'party'
  | 'welcome'
  | 'happy'
  | 'wishes'
  | 'letter'
  | 'closing';

export interface ImageSlotData {
  /** URL, /images/... path, otter:<variant>, or idb:<uploadId> while drafting */
  src: string;
  alt: string;
  crop: CropSettings;
  /** Optional caption for polaroids/photo strips */
  caption?: string;
}

export interface MonthWish {
  month: string;
  wish: string;
}

export interface ScrapbookContent {
  meta: {
    title: string;
    targetDate: string;
    teaser: string;
  };
  screen1: {
    eyebrow: string;
    heading: string;
    teaser: string;
    arrivedMessage: string;
    buttonText: string;
    otter: ImageSlotData;
  };
  screen2: {
    stripDate: string;
    stripFooter: string;
    photos: ImageSlotData[];
    eyebrow: string;
    heading: string;
    year: string;
    subtitle: string;
  };
  screen3: {
    leaveBehindTitle: string;
    leaveBehindSubtitle: string;
    leaveBehind: string[];
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeNote: string;
    welcomeOtter: ImageSlotData;
  };
  screen4: {
    photo: ImageSlotData;
    heading: string;
    caption: string;
    resolutionsTitle: string;
    resolutionsSubtitle: string;
    resolutions: string[];
  };
  screen5: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nextLabel: string;
    cards: {
      happy: {
        title: string;
        subtitle: string;
        otter: ImageSlotData;
      };
      wishes: {
        title: string;
        subtitle: string;
        otter: ImageSlotData;
      };
      letter: {
        title: string;
        subtitle: string;
        otter: ImageSlotData;
      };
    };
    happyPage: {
      title: string;
      subtitle: string;
      items: string[];
      polaroids: ImageSlotData[];
    };
    wishesPage: {
      title: string;
      subtitle: string;
      months: MonthWish[];
    };
    letterPage: {
      title: string;
      keychainLabel: string;
      keychainPhoto: ImageSlotData;
      fromLabel: string;
      fromName: string;
      salutation: string;
      body: string;
      stampText: string;
    };
  };
  screen6: {
    eyebrow: string;
    heading: string;
    message: string;
    signature: string;
    replayText: string;
    otter: ImageSlotData;
  };
}

export type ScreenId =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '5a'
  | '5b'
  | '5c'
  | '6';

export const DEFAULT_CROP: CropSettings = { x: 50, y: 50, zoom: 1 };

export function parseOtterVariant(src: string | undefined): OtterVariant | null {
  if (!src || !src.startsWith('otter:')) return null;
  const variant = src.slice('otter:'.length) as OtterVariant;
  const valid: OtterVariant[] = ['party', 'welcome', 'happy', 'wishes', 'letter', 'closing'];
  return valid.includes(variant) ? variant : null;
}

export function isIdbImage(src: string | undefined): boolean {
  return Boolean(src && src.startsWith('idb:'));
}

export function extractIdbId(src: string): string {
  return src.slice('idb:'.length);
}
