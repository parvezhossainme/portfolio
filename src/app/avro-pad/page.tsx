import type { Metadata } from 'next';

import { AvroPadEditor } from '@/components/sections/avro-pad-editor';

export const metadata: Metadata = {
  title: 'Avro Pad | MD Parvez Hossain',
  description: 'Bangla typing tool with Avro phonetic input, integrated into the portfolio design.',
  alternates: { canonical: 'https://parvezhossainme.com/avro-pad' },
};

export default function AvroPadPage() {
  return (
    <div className="mx-auto h-[calc(100dvh-5rem)] w-full max-w-7xl overflow-hidden px-2 pb-2 pt-16 sm:px-3 sm:pb-3 sm:pt-18 lg:px-4 lg:pb-4 lg:pt-20">
      <AvroPadEditor />
    </div>
  );
}