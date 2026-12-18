'use client';

import LearnLayout from '@/components/Learn/LearnLayout';
import QuranOverview from './QuranOverview';
import { quranConfig } from './data';

export default function QuranLearn() {
	return <LearnLayout {...quranConfig} title='خرائط سور القرآن' sidebarSide='right' overview={<QuranOverview />} />;
}
