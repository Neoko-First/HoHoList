import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HoHoList',
  description: 'Secret Santa organizer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
