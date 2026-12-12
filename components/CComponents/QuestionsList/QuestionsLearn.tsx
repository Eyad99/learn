'use client';

import LearnLayout from '@/components/Learn/LearnLayout';
import Overview from './Overview';
import { questionsConfig } from './config';

export default function QuestionsLearn() {
	return <LearnLayout {...questionsConfig} title='All questions & tracks' overview={<Overview />} />;
}
