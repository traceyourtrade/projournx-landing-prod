import {
  TerminalIcon,
  CloudSyncIcon,
  BarGraphIcon,
  BookIcon,
  CurrentIcon,
  WalletIcon
} from '@/components/common/svgIcons';

export const whyWeExist = [
  {
    icon: TerminalIcon,
    title: 'Clean Interface',
    description: 'Simple, distraction-free trade journaling'
  },
  {
    icon: CloudSyncIcon,
    title: 'Real-Time Sync',
    description: 'Instant updates from your broker or exchange.'
  },
  {
    icon: BarGraphIcon,
    title: 'Smart Analytics',
    description: 'Track performance with powerful insights.'
  },
  {
    icon: BookIcon,
    title: 'Journaling & Reflection',
    description: 'Log, learn, and optimize every move.'
  },
  {
    icon: CurrentIcon,
    title: 'Strategy Backtesting',
    description: 'Test ideas with data, not guesswork.'
  },
  {
    icon: WalletIcon,
    title: 'Affordable',
    description: 'Top-tier tools at a fraction of global costs.'
  },
] as const;

export type WhyWeExistType = (typeof whyWeExist)[number];

