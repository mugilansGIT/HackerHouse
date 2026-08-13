export type PageStep = 'LOADING' | 'HOME' | 'FORM' | 'GENERATED_PASS';

export interface BuilderPassData {
  fullName: string;
  stackRole: string;
  photoUrl: string;
  builderClass: string;
  ticketId: string;
  joinedDate: string;
}

export interface PresetSamplePhoto {
  id: string;
  name: string;
  role: string;
  url: string;
  builderClass: string;
}
