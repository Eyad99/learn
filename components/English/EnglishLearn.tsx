'use client';

import LearnLayout from '@/components/Learn/LearnLayout';
import EnglishOverview from './EnglishOverview';
import { englishConfig } from './data';

export default function EnglishLearn() {
	return <LearnLayout {...englishConfig} title='English from scratch' overview={<EnglishOverview />} />;
}
