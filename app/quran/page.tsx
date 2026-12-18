import type { Metadata } from 'next';
import QuranLearn from '@/components/Quran/QuranLearn';

export const metadata: Metadata = {
	title: 'خرائط سور القرآن الكريم',
	description: 'خارطة ذهنية بسيطة لموضوعات كل صفحة من صفحات المصحف، مع الآيات والتفسير الميسر كدليل. البداية بسورة البقرة.',
};

export default function Quran() {
	return <QuranLearn />;
}
