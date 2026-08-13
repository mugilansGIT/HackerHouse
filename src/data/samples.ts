import { PresetSamplePhoto, BuilderPassData } from '../types';

export const SAMPLE_BUILDERS: PresetSamplePhoto[] = [
  {
    id: 'arjun',
    name: 'ARJUN DEV',
    role: 'Full Stack Developer',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    builderClass: 'WAVE MAKER'
  },
  {
    id: 'satoshi',
    name: 'SATOSHI NAKAMOTO',
    role: 'Protocol & Rust Engineer',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    builderClass: 'PARADISE SHIPPER'
  },
  {
    id: 'priya',
    name: 'PRIYA SHARMA',
    role: 'AI & Systems Builder',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
    builderClass: 'AI MAGICIAN'
  },
  {
    id: 'alex',
    name: 'ALEX RIVERA',
    role: 'Smart Contract & Web3',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    builderClass: 'CODE SURFER'
  }
];

export const DEFAULT_PASS_DATA: BuilderPassData = {
  fullName: '',
  stackRole: '',
  photoUrl: '',
  builderClass: 'WAVE MAKER',
  ticketId: 'HH-GOA-2026-842',
  joinedDate: '28-31 OCT 2026'
};

export const BUILDER_CLASSES = [
  'WAVE MAKER',
  'CODE SURFER',
  'PARADISE SHIPPER',
  'AI MAGICIAN',
  'BUG SLAYER',
  'SOLANA NINJA',
  'HACKATHON HERO'
];
