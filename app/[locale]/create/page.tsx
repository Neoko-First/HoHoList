import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { CreateGroupForm } from './create-group-form';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Create' });
  return { title: t('title') };
}

export default async function CreatePage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <AppBar locale={locale} />
      <CreateGroupForm locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
