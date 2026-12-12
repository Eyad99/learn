import type { Metadata } from 'next';
import EnglishLearn from '@/components/English/EnglishLearn';

export const metadata: Metadata = {
	title: 'English from Scratch',
	description: 'Learn English grammar and vocabulary step by step, explained in Arabic with examples and exercises.',
};

export default function English() {
	return <EnglishLearn />;
}
