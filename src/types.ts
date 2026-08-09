export interface BuilderInfo {
  name: string;
  role: string;
  builderTitle?: string;
  currentlyBuilding?: string;
  stack?: string;

  // New fields for event metadata
  eventName: string;          // e.g. "HH GOA"
  eventYear: string;          // e.g. "'26"
  headerLabel: string;        // e.g. "BUILDER PASS"
  headerSubLabel: string;     // e.g. "IDENTITY CARD"
  buildersCount: string;      // e.g. "247 BUILDERS"

  location: string;           // e.g. "GOA, INDIA"
  dates: string;              // e.g. "28—31 OCT 2026"
  coordinates: string;        // e.g. "15.2993° N · 74.1240° E"
  hashtag: string;            // e.g. "#FrameInGoa"
  website: string;            // e.g. "hhgoa.com"
}

export interface ImageAdjust {
  /** 1 = fit frame exactly, >1 = zoom in */
  scale: number;
  /** -0.5 .. 0.5 fraction of remaining horizontal pan space */
  offsetX: number;
  /** -0.5 .. 0.5 fraction of remaining vertical pan space */
  offsetY: number;
}

export type Format = 'pfp' | 'builder';

export interface AppState {
  photo: File | null;
  photoUrl: string | null;
  format: Format;
  builderInfo: BuilderInfo;
  imageAdjust: ImageAdjust;
  generatedImage: string | null;
  isGenerating: boolean;
  isDragging: boolean;
  error: string | null;
  step: 'upload' | 'generate';
}
